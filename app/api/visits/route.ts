import { promises as fs } from 'fs';
import { NextResponse } from 'next/server';
import path from 'path';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const counterFile = path.join('/tmp', 'pankaj-portfolio-visitor-count.json');
let updateQueue: Promise<number> = Promise.resolve(40);

async function readCount() {
    try {
        const value = JSON.parse(await fs.readFile(counterFile, 'utf8')) as {
            count?: number;
        };
        return Number.isFinite(value.count) ? Number(value.count) : 40;
    } catch {
        return 40;
    }
}

export async function GET() {
    return NextResponse.json(
        { count: await readCount() },
        { headers: { 'Cache-Control': 'no-store' } },
    );
}

export async function POST() {
    try {
        const operation = updateQueue.then(async () => {
            const count = (await readCount()) + 1;
            await fs.writeFile(counterFile, JSON.stringify({ count }), 'utf8');
            return count;
        });
        updateQueue = operation.catch(() => 40);

        return NextResponse.json(
            { count: await operation },
            { headers: { 'Cache-Control': 'no-store' } },
        );
    } catch {
        return NextResponse.json(
            { error: 'Unable to update visitor count' },
            { status: 500 },
        );
    }
}
