import React, { useEffect, useRef, useState } from 'react';

interface SubStepAudioVisualizationProps {
    audioUrl: string;
    className?: string;
    onRepeat?: (replayFunction: () => void) => void;
    autoPlay?: boolean;
}

export default function SubStepAudioVisualization({ 
    audioUrl, 
    className = '', 
    onRepeat,
    autoPlay = true 
}: SubStepAudioVisualizationProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasPlayed, setHasPlayed] = useState(false);
    const [bars, setBars] = useState<number[]>([]);

    // Initialize bars with random heights for animation
    useEffect(() => {
        const initialBars = Array.from({ length: 12 }, () => Math.random() * 0.3 + 0.1);
        setBars(initialBars);
    }, []);

    // Reset hasPlayed when audioUrl changes
    useEffect(() => {
        setHasPlayed(false);
        setIsPlaying(false);
    }, [audioUrl]);

    // Animate bars based on audio playback
    useEffect(() => {
        if (!isPlaying) {
            // When not playing, set bars to flat (minimum height)
            setBars(Array.from({ length: 12 }, () => 0.1));
            return;
        }

        const animateBars = () => {
            setBars(prevBars => 
                prevBars.map(() => Math.random() * 0.8 + 0.2)
            );
        };

        const interval = setInterval(animateBars, 150);
        return () => clearInterval(interval);
    }, [isPlaying]);

    // Handle audio events
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        const handleEnded = () => {
            setIsPlaying(false);
            setHasPlayed(true);
        };
        const handleCanPlay = () => {
            // Auto-play the audio when ready (if autoPlay is true and not played before)
            if (autoPlay && !hasPlayed) {
                audio.play().catch(() => {
                    // Handle autoplay restrictions gracefully
                    console.log('Autoplay prevented');
                });
            }
        };

        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('canplay', handleCanPlay);

        return () => {
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('canplay', handleCanPlay);
        };
    }, [audioUrl, hasPlayed, autoPlay]);

    // Expose replay function
    useEffect(() => {
        if (onRepeat) {
            const replay = () => {
                const audio = audioRef.current;
                if (audio) {
                    audio.currentTime = 0;
                    audio.play().catch(() => {
                        console.log('Replay failed');
                    });
                }
            };
            onRepeat(replay);
        }
    }, [onRepeat, audioUrl]);

    return (
        <div className={`flex items-center justify-center gap-1 ${className}`}>
            {/* Hidden audio element */}
            <audio
                ref={audioRef}
                src={audioUrl}
                preload="auto"
            />
            
            {/* Audio visualization bars */}
            <div className="flex items-end gap-1 h-12">
                {bars.map((height, index) => (
                    <div
                        key={index}
                        className="w-1 bg-gradient-to-t from-blue-400 to-purple-500 rounded-full transition-all duration-150 ease-out"
                        style={{
                            height: `${height * 100}%`,
                            minHeight: '8px',
                            animationDelay: `${index * 50}ms`
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
