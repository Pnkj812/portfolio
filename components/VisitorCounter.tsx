'use client';

import { Eye } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const VisitorCounter = () => {
    const [count, setCount] = useState<number | null>(null);
    const hasCountedVisit = useRef(false);

    useEffect(() => {
        if (hasCountedVisit.current) return;
        hasCountedVisit.current = true;

        fetch('/api/visits', {
            method: 'POST',
            cache: 'no-store',
        })
            .then((response) => {
                if (!response.ok) throw new Error('Visitor counter failed');
                return response.json() as Promise<{ count: number }>;
            })
            .then((data) => setCount(data.count))
            .catch(() => setCount(null));
    }, []);

    return (
        <div
            className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-2 text-xs text-muted-foreground"
            title="Total portfolio visits"
            aria-live="polite"
        >
            <Eye size={14} className="text-primary" aria-hidden="true" />
            <span>Visitors</span>
            <span className="min-w-4 font-semibold text-foreground">
                {count === null ? '—' : count.toLocaleString('en-IN')}
            </span>
        </div>
    );
};

export default VisitorCounter;
