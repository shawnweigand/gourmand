import { WarpDialog, WarpDialogContent, WarpDialogTrigger } from '@/components/ui/warp-dialog';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { router } from '@inertiajs/react';

interface GenerateImageDialogProps {
    trigger: React.ReactNode;
    onGenerate: () => void;
    context?: 'recipe' | 'step';
    stepIndex?: number;
    recipeUuid: string;
}

export default function GenerateImageDialog({ trigger, onGenerate, context = 'recipe', stepIndex, recipeUuid }: GenerateImageDialogProps) {
    const getContextText = () => {
        switch (context) {
            case 'step':
                return `Your AI assistant is ready to create a beautiful image for step ${stepIndex !== undefined ? stepIndex + 1 : 'this'}!`;
            case 'recipe':
            default:
                return 'Your AI assistant is ready to create a beautiful image for your recipe!';
        }
    };

    const handleGenerate = () => {
        if (context === 'recipe') {
            console.log('Generate button clicked for: Recipe Cover Image');
        } else if (context === 'step') {
            console.log(`Generate button clicked for: Step ${stepIndex !== undefined ? stepIndex + 1 : 'Unknown'} Image`);
        }

        // Make API call to generate image
        router.post(`/recipe-v2/${recipeUuid}/generate-image`, {
            context: context,
            step_index: stepIndex,
        }, {
            onSuccess: () => {
                console.log('Image generation request sent successfully');
                onGenerate();
            },
            onError: (errors) => {
                console.error('Error generating image:', errors);
            }
        });
    };

    return (
        <WarpDialog>
            <WarpDialogTrigger asChild>
                {trigger}
            </WarpDialogTrigger>
            <WarpDialogContent>
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-10 shadow-2xl border border-zinc-200 dark:border-zinc-700 max-w-lg mx-4">
                    <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Sparkles className="w-10 h-10 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                            Generate with <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Sous Chef</span>
                        </h2>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                            {getContextText()}
                        </p>
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                            <div className="flex items-center justify-center gap-2">
                                <span className="text-base font-medium text-blue-900 dark:text-blue-100">
                                    💎 This will use 1 generation
                                </span>
                            </div>
                        </div>
                        <div className="flex gap-4 justify-center">
                            <Button
                                variant="default"
                                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg"
                                onClick={handleGenerate}
                            >
                                Generate Image
                            </Button>
                            <Button
                                variant="outline"
                                className="px-8 py-3 text-lg"
                            >
                                Cancel
                            </Button>
                        </div>
                    </div>
                </div>
            </WarpDialogContent>
        </WarpDialog>
    );
}
