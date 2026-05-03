import { useEffect, useRef, useState } from 'react';

export function useEasterEgg(clickThreshold = 5) {
    const [clickCount, setClickCount] = useState(0);
    const [isDancing, setIsDancing] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const resetTimerRef = useRef(null);
    const danceTimerRef = useRef(null);
    const toastTimerRef = useRef(null);

    const clearTimer = (timerRef) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    useEffect(() => {
        clearTimer(resetTimerRef);

        if (clickCount > 0 && clickCount < clickThreshold && !isDancing) {
            // Reset counter if they don't click fast enough
            resetTimerRef.current = setTimeout(() => setClickCount(0), 4000);
        }

        return () => clearTimer(resetTimerRef);
    }, [clickCount, clickThreshold, isDancing]);

    useEffect(() => () => {
        clearTimer(resetTimerRef);
        clearTimer(danceTimerRef);
        clearTimer(toastTimerRef);
    }, []);

    const handleClick = () => {
        if (isDancing) return;

        setClickCount((prev) => {
            const nextCount = prev + 1;

            if (nextCount >= clickThreshold) {
                clearTimer(resetTimerRef);
                clearTimer(danceTimerRef);
                clearTimer(toastTimerRef);

                setIsDancing(true);
                setShowToast(true);

                danceTimerRef.current = setTimeout(() => {
                    setIsDancing(false);
                    setClickCount(0);
                }, 5000);

                toastTimerRef.current = setTimeout(() => {
                    setShowToast(false);
                }, 3000);
            }

            return nextCount;
        });
    };

    return { clickCount, isDancing, showToast, handleClick };
}
