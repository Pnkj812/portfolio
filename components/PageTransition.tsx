'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

gsap.registerPlugin(useGSAP);

export default function PageTransition({
    children,
}: {
    children: React.ReactNode;
}) {
    useGSAP(() => {
        const timeline = gsap.timeline();

        timeline
            .to('.page-transition--inner', {
                yPercent: 0,
                duration: 0.2,
            })
            .to('.page-transition--inner', {
                yPercent: -100,
                duration: 0.2,
            })
            .to('.page-transition', {
                yPercent: -100,
            });
    });

    return (
        <div>
            <div className="page-transition fixed left-0 top-0 z-[5] h-screen w-screen bg-background-light">
                <div className="page-transition--inner fixed left-0 top-0 z-[5] h-screen w-screen translate-y-full bg-primary" />
            </div>
            {children}
        </div>
    );
}
