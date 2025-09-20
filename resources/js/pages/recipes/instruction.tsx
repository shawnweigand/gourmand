import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ChefHat, Play, Pause, RotateCcw, X, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import AudioVisualization from '@/components/audio-visualization';
import SubStepAudioVisualization from '@/components/substep-audio-visualization';

interface InstructionPageProps {
    recipe: App.Data.RecipeData;
    instruction: App.Data.InstructionData;
    currentInstructionIndex: number;
}

export default function InstructionPage({
    recipe,
    instruction,
    currentInstructionIndex
}: InstructionPageProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [showControls, setShowControls] = useState(false);
    const [completedSubSteps, setCompletedSubSteps] = useState<Set<number>>(new Set());
    const [currentSubStepIndex, setCurrentSubStepIndex] = useState(0);
    const [showFirstInstructionOverlay, setShowFirstInstructionOverlay] = useState(true);
    const [audioReplayFunction, setAudioReplayFunction] = useState<(() => void) | null>(null);
    const [currentSubStepAudioReplayFunction, setCurrentSubStepAudioReplayFunction] = useState<(() => void) | null>(null);

    // Derived values from the available data
    const totalSteps = recipe.instructions.length;
    const currentIndex = currentInstructionIndex;
    const allInstructions = recipe.instructions;
    
    // Get current substep video or fallback to instruction image
    const currentVideoSource = instruction.substeps.length > 0 && instruction.substeps[currentSubStepIndex]
        ? instruction.substeps[currentSubStepIndex].video
        : instruction.image;
    
    // Check if this is the first instruction
    const isFirstInstruction = currentIndex === 0;

    const togglePlayPause = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
                setIsPlaying(true);
            } else {
                videoRef.current.pause();
                setIsPlaying(false);
            }
        }
    };

    const goToNextStep = () => {
        if (currentIndex < totalSteps - 1) {
            const nextInstruction = allInstructions[currentIndex + 1];
            router.visit(`/recipes/${recipe.slug}/instructions/${nextInstruction.uuid}`);
        }
    };

    const goToNextSubStep = () => {
        if (instruction.substeps.length === 0) {
            goToNextStep();
            return;
        }

        if (currentSubStepIndex < instruction.substeps.length - 1) {
            // Mark current substep as completed
            setCompletedSubSteps(prev => new Set([...prev, currentSubStepIndex]));
            setCurrentSubStepIndex(prev => prev + 1);
        } else {
            // All substeps completed, go to next step
            setCompletedSubSteps(prev => new Set([...prev, currentSubStepIndex]));
            goToNextStep();
        }
    };

    const goToSubStep = (targetIndex: number) => {
        if (targetIndex >= 0 && targetIndex < instruction.substeps.length) {
            // Mark all previous substeps as completed when jumping forward
            if (targetIndex > currentSubStepIndex) {
                const newCompletedSteps = new Set(completedSubSteps);
                for (let i = currentSubStepIndex; i < targetIndex; i++) {
                    newCompletedSteps.add(i);
                }
                setCompletedSubSteps(newCompletedSteps);
            }
            // When jumping backward, remove completion status from later steps
            else if (targetIndex < currentSubStepIndex) {
                const newCompletedSteps = new Set(completedSubSteps);
                for (let i = targetIndex; i <= currentSubStepIndex; i++) {
                    newCompletedSteps.delete(i);
                }
                setCompletedSubSteps(newCompletedSteps);
            }
            
            setCurrentSubStepIndex(targetIndex);
        }
    };

    const removeFirstInstructionOverlay = () => {
        setShowFirstInstructionOverlay(false);
    };

    const goToPreviousStep = () => {
        if (currentIndex > 0) {
            const prevInstruction = allInstructions[currentIndex - 1];
            router.visit(`/recipes/${recipe.slug}/instructions/${prevInstruction.uuid}`);
        }
    };

    const goToRecipe = () => {
        router.visit(`/recipes/${recipe.slug}`);
    };

    // Handle keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                goToRecipe();
            } else if (event.key === ' ') {
                event.preventDefault();
                if (isFirstInstruction && showFirstInstructionOverlay) {
                    removeFirstInstructionOverlay();
                } else {
                    goToNextSubStep();
                }
            } else if (event.key.toLowerCase() === 'r') {
                event.preventDefault();
                // Use intro audio replay function on first instruction overlay, otherwise use current substep audio
                if (isFirstInstruction && showFirstInstructionOverlay && audioReplayFunction) {
                    audioReplayFunction();
                } else if (currentSubStepAudioReplayFunction) {
                    currentSubStepAudioReplayFunction();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [currentSubStepIndex, instruction.substeps.length, isFirstInstruction, showFirstInstructionOverlay, audioReplayFunction, currentSubStepAudioReplayFunction]);

    // Handle video events
    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            const handlePlay = () => setIsPlaying(true);
            const handlePause = () => setIsPlaying(false);

            video.addEventListener('play', handlePlay);
            video.addEventListener('pause', handlePause);

            return () => {
                video.removeEventListener('play', handlePlay);
                video.removeEventListener('pause', handlePause);
            };
        }
    }, []);

    // Handle video source changes when substep changes
    useEffect(() => {
        const video = videoRef.current;
        if (video && currentVideoSource) {
            // Load the new video source and play if it was playing before
            const wasPlaying = !video.paused;
            video.src = currentVideoSource;
            video.load(); // Reload the video element with new source
            
            if (wasPlaying) {
                video.play().catch(() => {
                    // Handle autoplay restrictions gracefully
                    setIsPlaying(false);
                });
            }
        }
    }, [currentVideoSource, currentSubStepIndex]);

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            <Head title={`Step ${currentIndex + 1}: ${instruction.title} - ${recipe.title}`} />

            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-6">
                <div className="flex items-center justify-between">
                    <Button
                        variant="ghost"
                        onClick={goToRecipe}
                        className="flex items-center gap-2 text-white hover:bg-white/20"
                    >
                        <div className="px-2 py-1 bg-white/20 rounded text-xs font-mono text-white border border-white/30">
                            Esc
                        </div>
                        <span className="text-sm font-medium">Close</span>
                    </Button>

                    <div className="flex items-center gap-4">
                        <div className="text-sm text-white/80">
                            Step {currentIndex + 1} of {totalSteps}
                        </div>
                        <div className="w-32 bg-white/20 rounded-full h-2">
                            <div
                                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${((currentIndex + 1) / totalSteps) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Audio Visualization - Bottom Middle */}
            {(!isFirstInstruction || !showFirstInstructionOverlay) && instruction.substeps.length > 0 && instruction.substeps[currentSubStepIndex]?.audio && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                        <div className="flex flex-col items-center gap-4">
                            <SubStepAudioVisualization 
                                audioUrl={instruction.substeps[currentSubStepIndex].audio} 
                                className="justify-center"
                                onRepeat={(replayFunction) => setCurrentSubStepAudioReplayFunction(() => replayFunction)}
                                autoPlay={true}
                            />
                            
                            {/* R key for audio replay - positioned below audio bars */}
                            {currentSubStepAudioReplayFunction && (
                                <div className="flex items-center justify-center">
                                    <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg border border-white/20">
                                        <div className="w-8 h-8 bg-white/20 rounded text-sm font-mono text-white border border-white/30 shadow-lg flex items-center justify-center">
                                            R
                                        </div>
                                        <span className="text-sm text-white/90 font-medium">
                                            Press to replay
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content - Video takes 2/3, Instructions take 1/3 */}
            <div className="flex h-full">
                {/* Video Section - 2/3 of screen */}
                <div
                    className="w-2/3 relative group cursor-pointer"
                    onMouseEnter={() => setShowControls(true)}
                    onMouseLeave={() => setShowControls(false)}
                    onClick={togglePlayPause}
                >
                    <div className="h-full overflow-hidden">
                        <video
                            ref={videoRef}
                            src={currentVideoSource}
                            className="h-full w-full object-cover"
                            autoPlay
                            muted
                            loop
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    {/* Play/Pause Button Overlay */}
                    <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                        showControls ? 'opacity-100' : 'opacity-0'
                    }`}>
                        {/* Transparent black overlay */}
                        <div className="absolute inset-0 bg-black/30 transition-opacity duration-300" />

                        {/* Play/Pause Button */}
                        <Button
                            onClick={togglePlayPause}
                            className="relative z-10 w-20 h-20 bg-black/50 hover:bg-black/70 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 p-0"
                        >
                            {isPlaying ? (
                                <Pause size={32} className="fill-white" />
                            ) : (
                                <Play size={32} className="fill-white ml-1" />
                            )}
                        </Button>
                    </div>
                </div>

                {/* First Instruction Darkened Overlay */}
                {isFirstInstruction && showFirstInstructionOverlay && (
                    <div className="absolute inset-0 bg-black/80 z-20 flex items-center justify-center">
                        <div className="text-center">
                            {/* Audio Visualization */}
                            {recipe.intro_audio && (
                                <div className="mb-8">
                                    {/* R key for audio replay - positioned above audio bars */}
                                    {audioReplayFunction && (
                                        <div className="flex items-center justify-center mb-4">
                                            <div className="flex items-center gap-3 p-3 bg-white/10 rounded-lg border border-white/20">
                                                <div className="w-8 h-8 bg-white/20 rounded text-sm font-mono text-white border border-white/30 shadow-lg flex items-center justify-center">
                                                    R
                                                </div>
                                                <span className="text-sm text-white/90 font-medium">
                                                    Press to replay
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                    
                                    <AudioVisualization 
                                        audioUrl={recipe.intro_audio} 
                                        className="justify-center"
                                        onRepeat={(replayFunction) => setAudioReplayFunction(() => replayFunction)}
                                    />
                                </div>
                            )}

                            <h2 className="text-4xl font-bold text-white mb-8">
                                Ready to start cooking?
                            </h2>
                            
                            <div
                                className="flex items-center justify-center gap-3 p-6 bg-white/10 rounded-lg border border-white/20 cursor-pointer hover:bg-white/20 transition-colors"
                                onClick={removeFirstInstructionOverlay}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="px-4 py-2 bg-white/20 rounded text-lg font-mono text-white border border-white/30 shadow-lg">
                                        Space
                                    </div>
                                    <span className="text-lg text-white font-medium">
                                        Press to start cooking
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Instructions Section - 1/3 of screen */}
                <div className="w-1/3 bg-white dark:bg-zinc-900 p-8 overflow-y-auto">
                    <div className="flex flex-col h-full">
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                    <span className="text-2xl font-bold text-white">
                                        {currentIndex + 1}
                                    </span>
                                </div>
                                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {instruction.title}
                                </h1>
                            </div>

                            {/* Sub-steps */}
                            {instruction.substeps.length > 0 && (
                                <div className="space-y-4">
                                    {instruction.substeps.map((subStep: App.Data.SubStepData, index: number) => {
                                        const isCompleted = completedSubSteps.has(index);
                                        const isCurrent = index === currentSubStepIndex;

                                        return (
                                            <div 
                                                key={index} 
                                                className={`flex gap-4 transition-all duration-300 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg p-3 ${
                                                    isCurrent 
                                                        ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800' 
                                                        : 'hover:border hover:border-zinc-200 dark:hover:border-zinc-700'
                                                }`}
                                                onClick={() => goToSubStep(index)}
                                            >
                                                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                                    isCompleted
                                                        ? 'bg-green-500 text-white'
                                                        : isCurrent
                                                            ? 'bg-blue-500 text-white'
                                                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                                                }`}>
                                                    {isCompleted ? (
                                                        <Check size={16} />
                                                    ) : (
                                                        <span className="text-sm font-medium">
                                                            {index + 1}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className={`leading-relaxed transition-all duration-300 ${
                                                    isCompleted
                                                        ? 'text-green-700 dark:text-green-300 line-through'
                                                        : isCurrent
                                                            ? 'text-blue-700 dark:text-blue-300 font-medium'
                                                            : 'text-zinc-700 dark:text-zinc-300'
                                                }`}>
                                                    {subStep.text}
                                                </p>
                                            </div>
                                        );
                                    })}

                                    {/* Spacebar instruction */}
                                    <div
                                        className="mt-6 flex items-center justify-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
                                        onClick={goToNextSubStep}
                                    >
                                        <div className="flex items-center gap-2">
                                            <div className="px-3 py-1 bg-zinc-200 dark:bg-zinc-700 rounded text-sm font-mono text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-600 shadow-sm">
                                                Space
                                            </div>
                                            <span className="text-sm text-zinc-600 dark:text-zinc-400">
                                                Press to go to next substep
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Navigation */}
                        <div className="flex items-center justify-between pt-6 border-t border-zinc-200 dark:border-zinc-700">
                            <Button
                                variant="outline"
                                onClick={goToPreviousStep}
                                disabled={currentIndex === 0}
                                className="flex items-center gap-2"
                            >
                                <ArrowLeft size={16} />
                                Previous
                            </Button>

                            <div className="flex gap-3">
                                {currentIndex < totalSteps - 1 ? (
                                    <Button
                                        onClick={goToNextStep}
                                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                                    >
                                        Next Step
                                        <ArrowRight size={16} />
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={goToRecipe}
                                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                                    >
                                        Complete Recipe
                                        <ChefHat size={16} />
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
