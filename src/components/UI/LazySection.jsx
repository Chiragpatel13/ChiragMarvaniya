"use client";
import { useEffect, useRef, useState } from 'react';

export function LazySection({ children, offset = "200px" }) {
    const [isInView, setIsInView] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                } else {
                    setIsInView(false);
                }
            },
            {
                rootMargin: offset,
                threshold: 0.01
            }
        );

        const currentRef = containerRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [offset]);

    return (
        <div ref={containerRef} className="w-full h-full min-h-[100px]">
            {isInView ? children : <div className="w-full h-full bg-transparent" />}
        </div>
    );
}

export default LazySection;
