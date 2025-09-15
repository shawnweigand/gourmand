import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ChefHat, Play, Pause, RotateCcw, X } from 'lucide-react';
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
                togglePlayPause();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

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
                        <X size={20} />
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
                    className="w-2/3 relative group"
                    onMouseEnter={() => setShowControls(true)}
                    onMouseLeave={() => setShowControls(false)}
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
                                    {instruction.subSteps.map((subStep) => (
                                        <div key={subStep.order} className="flex gap-4">
                                            <div className="flex-shrink-0 w-8 h-8 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                                                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                                    {subStep.order}
                                                </span>
                                            </div>
                                            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                                                {subStep.step}
                                            </p>
                                        </div>
                                    ))}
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
