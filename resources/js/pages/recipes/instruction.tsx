import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ChefHat, Play, Pause, RotateCcw, X, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface SubStep {
    order: number;
    step: string;
}

interface Instruction {
    uuid: string;
    order: number;
    step: string;
    subSteps: SubStep[];
}

interface Recipe {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    alt: string;
    cookingTime: number;
    calories: number;
    servings: number;
    dietCount: number;
    isPopular: boolean;
    dietIds: string[];
    allergens: string[];
    ingredients: Array<{ id: number; name: string; image: string; quantity: string }>;
    equipment: Array<{ id: number; name: string; image: string }>;
    instructions: Instruction[];
}

interface InstructionPageProps {
    recipe: Recipe;
    instruction: Instruction;
    allInstructions: Instruction[];
    currentIndex: number;
    totalSteps: number;
}

export default function InstructionPage({
    recipe,
    instruction,
    allInstructions,
    currentIndex,
    totalSteps
}: InstructionPageProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [showControls, setShowControls] = useState(false);
    const [completedSubSteps, setCompletedSubSteps] = useState<Set<number>>(new Set());
    const [currentSubStepIndex, setCurrentSubStepIndex] = useState(0);
    const [showFirstInstructionOverlay, setShowFirstInstructionOverlay] = useState(true);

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
        if (instruction.subSteps.length === 0) {
            goToNextStep();
            return;
        }

        if (currentSubStepIndex < instruction.subSteps.length - 1) {
            // Mark current substep as completed
            setCompletedSubSteps(prev => new Set([...prev, currentSubStepIndex]));
            setCurrentSubStepIndex(prev => prev + 1);
        } else {
            // All substeps completed, go to next step
            setCompletedSubSteps(prev => new Set([...prev, currentSubStepIndex]));
            goToNextStep();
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
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [currentSubStepIndex, instruction.subSteps.length, isFirstInstruction, showFirstInstructionOverlay]);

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

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            <Head title={`Step ${instruction.order}: ${instruction.step} - ${recipe.title}`} />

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
                            Step {instruction.order} of {totalSteps}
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
                            src="/images/recipes/step-vid.mp4"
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
                                        {instruction.order}
                                    </span>
                                </div>
                                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {instruction.step}
                                </h1>
                            </div>

                            {/* Sub-steps */}
                            {instruction.subSteps.length > 0 && (
                                <div className="space-y-4">
                                    {instruction.subSteps.map((subStep, index) => {
                                        const isCompleted = completedSubSteps.has(index);
                                        const isCurrent = index === currentSubStepIndex;

                                        return (
                                            <div key={subStep.order} className={`flex gap-4 transition-all duration-300 ${
                                                isCurrent ? 'bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800' : ''
                                            }`}>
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
                                                            {subStep.order}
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
                                                    {subStep.step}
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
