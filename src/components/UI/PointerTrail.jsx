"use client";
import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function PointerTrail() {
    const isVisible = useRef(false);
    const [visibleState, setVisibleState] = useState(false);

    // Using useMotionValue directly for performance
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Spring configs for the outer trailing circle (lag effect)
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            if (!isVisible.current) {
                isVisible.current = true;
                setVisibleState(true);
            }
            // Update center dot instantly
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseLeave = () => {
            isVisible.current = false;
            setVisibleState(false);
        };

        window.addEventListener("mousemove", moveCursor);
        document.body.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            document.body.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [cursorX, cursorY]);

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block">
            {/* Outer trailing circle */}
            <motion.div
                className="fixed top-0 left-0 w-10 h-10 border-[1.5px] border-white rounded-full"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: visibleState ? 1 : 0
                }}
            />
            {/* Inner responsive dot */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-[#00d4ff] rounded-full shadow-[0_0_10px_#00d4ff]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: visibleState ? 1 : 0
                }}
            />
        </div>
    );
}
