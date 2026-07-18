'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 70%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const phrases = gsap.utils.toArray<HTMLElement>(
                '.highlight-phrase',
            );

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: '.about-description',
                    start: 'top 75%',
                    end: 'bottom 35%',
                    scrub: 0.6,
                },
            });

            phrases.forEach((phrase) => {
                tl.to(phrase, {
                    color: '#ff7a1a',
                    duration: 1,
                    ease: 'none',
                }).to(
                    phrase,
                    {
                        color: 'inherit',
                        duration: 1,
                        ease: 'none',
                    },
                    '+=0.35',
                );
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
    );

    return (
        <section className="pb-28 sm:pb-40 lg:pb-section" id="about-me">
            <div className="container" ref={container}>
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-thin mb-12 sm:mb-20 slide-up-and-fade">
                    I believe in a user centered design approach, ensuring that
                    every project I work on is tailored to meet the specific
                    needs of its users.
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade">
                    This is me.
                </p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-5">
                        <p className="text-3xl xs:text-4xl md:text-5xl break-words slide-up-and-fade">
                            Hi, I&apos;m PANKAJ SINGH.
                        </p>
                    </div>
                    <div className="md:col-span-7">
                        <div className="about-description text-base sm:text-lg text-muted-foreground max-w-[450px]">
                            <p className="slide-up-and-fade">
                                I&apos;m a{' '}
                                <span className="highlight-phrase">
                                    Full-Stack Developer
                                </span>{' '}
                                dedicated to turning ideas into scalable and
                                user-friendly web applications. I specialize in
                                building seamless{' '}
                                <span className="highlight-phrase">
                                    frontend experiences
                                </span>{' '}
                                and{' '}
                                <span className="highlight-phrase">
                                    robust backend systems
                                </span>
                                ,{' '}
                                <span className="highlight-phrase">
                                    creating complete end-to-end web solutions.
                                </span>
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                My approach focuses on developing secure,
                                high-performing, and scalable applications
                                tailored to both user needs and business
                                objectives. By prioritizing clean code,
                                responsive design, performance, security, and
                                efficient database management, I strive to
                                build reliable applications that deliver
                                engaging user experiences and real-world
                                results.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
