import { useEffect, useRef, useState } from "react";

interface InitialLoaderProps {
    progress: number;
    isSlowLoad: boolean;
}

const SLOW_LOAD_MESSAGES = [
    "Waking up server...",
    "Fetching products...",
    "Almost there...",
    "Just a few moments left...",
];

export const InitialLoader = ({ progress, isSlowLoad }: InitialLoaderProps) => {
    const [smoothProgress, setSmoothProgress] = useState(0);
    const [slowMsgIndex, setSlowMsgIndex] = useState(0);
    const currentRef = useRef(0);
    const targetRef = useRef(0);
    const actualProgressRef = useRef(progress);

    useEffect(() => {
        actualProgressRef.current = progress;
        if (progress > targetRef.current) {
            targetRef.current = progress;
        }
    }, [progress]);

    useEffect(() => {
        let animationFrameId: number;
        let lastTime = performance.now();

        const tick = (now: number) => {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            // Continuously trickle toward 92% while waiting for APIs so it never feels stuck
            if (actualProgressRef.current < 100 && targetRef.current < 92) {
                const remaining = 92 - targetRef.current;
                targetRef.current += remaining * 0.45 * dt;
            } else if (actualProgressRef.current >= 100) {
                targetRef.current = 100;
            }

            // Smoothly interpolate current value toward target at 60fps
            const speed = actualProgressRef.current >= 100 ? 10 : 5;
            const diff = targetRef.current - currentRef.current;

            if (Math.abs(diff) < 0.15 && actualProgressRef.current >= 100) {
                currentRef.current = 100;
            } else {
                currentRef.current += diff * Math.min(1, speed * dt);
            }

            setSmoothProgress(currentRef.current);

            if (currentRef.current < 100) {
                animationFrameId = requestAnimationFrame(tick);
            }
        };

        animationFrameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    useEffect(() => {
        if (!isSlowLoad) return;
        const interval = setInterval(() => {
            setSlowMsgIndex((prev) => (prev + 1) % SLOW_LOAD_MESSAGES.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [isSlowLoad]);

    const displayPercent = Math.min(100, Math.round(smoothProgress));

    const getStatusMessage = () => {
        if (displayPercent >= 100) return "Ready to shop";
        if (isSlowLoad) return SLOW_LOAD_MESSAGES[slowMsgIndex];
        if (displayPercent < 25) return "Setting up your store...";
        if (displayPercent < 55) return "Fetching products...";
        if (displayPercent < 85) return "Curating styles...";
        return "Almost there...";
    };

    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (smoothProgress / 100) * circumference;

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg px-6 select-none">
            <div className="flex flex-col items-center gap-6 animate-fade-up">
                <div className="relative flex items-center justify-center w-36 h-36">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="5"
                            className="text-black/10"
                        />
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="text-black"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-body text-4xl font-bold text-black tabular-nums">
                            {displayPercent}%
                        </span>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                    <p className="text-xs font-heading uppercase tracking-[0.25em] text-black text-center transition-opacity duration-300">
                        {getStatusMessage()}
                    </p>
                </div>
            </div>
        </div>
    );
};
