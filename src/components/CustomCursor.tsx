'use client';

import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Skip on touch/mobile devices
        if (window.matchMedia('(pointer: coarse)').matches) return;

        // Hide the default cursor globally
        document.documentElement.style.cursor = 'none';

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        // Ring lags slightly behind for the trailing effect
        let ringX = mouseX;
        let ringY = mouseY;
        let isPointer = false;
        let rafId: number;

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            const target = e.target as HTMLElement;
            const computed = window.getComputedStyle(target).cursor;
            isPointer =
                computed === 'pointer' ||
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') !== null ||
                target.closest('button') !== null;
        };

        const animate = () => {
            // Dot snaps instantly to the real mouse position
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
            }

            // Ring lerps toward the dot — the lower the factor, the more lag/trail
            const lerpFactor = 0.18;
            ringX += (mouseX - ringX) * lerpFactor;
            ringY += (mouseY - ringY) * lerpFactor;

            if (ringRef.current) {
                const scale = isPointer ? 2.2 : 1;
                ringRef.current.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px) scale(${scale})`;
                ringRef.current.style.borderColor = isPointer
                    ? 'rgba(168, 85, 247, 0.8)'
                    : 'rgba(255, 255, 255, 0.3)';
                ringRef.current.style.backgroundColor = isPointer
                    ? 'rgba(168, 85, 247, 0.08)'
                    : 'transparent';
            }

            rafId = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        rafId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(rafId);
            document.documentElement.style.cursor = '';
        };
    }, []);

    return (
        <>
            {/* Dot: snaps instantly */}
            <div
                ref={dotRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'white',
                    pointerEvents: 'none',
                    zIndex: 99999,
                    mixBlendMode: 'difference',
                    willChange: 'transform',
                }}
            />
            {/* Ring: smoothly trails behind */}
            <div
                ref={ringRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1.5px solid rgba(255,255,255,0.3)',
                    pointerEvents: 'none',
                    zIndex: 99998,
                    mixBlendMode: 'difference',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease',
                    willChange: 'transform',
                }}
            />
        </>
    );
}
