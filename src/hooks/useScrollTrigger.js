import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useScrollTrigger() {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Refresh ScrollTrigger when components mount/unmount
        ScrollTrigger.refresh();

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);
}
