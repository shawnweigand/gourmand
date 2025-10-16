import React, { useEffect } from "react";
import { useForm, Form } from "@inertiajs/react";
import { PromptBox } from "@/components/ui/prompt-box";
import { CyclingTags } from "@/components/ui/cycling-tags";
import { SuggestionButton } from "@/components/ui/suggestion-button";
import AppLayout from "@/layouts/app-layout";
import { type BreadcrumbItem } from "@/types";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

const breadcrumbs: BreadcrumbItem[] = [
    // {
    //     title: 'Kitchen',
    //     href: '/kitchen',
    // },
    // {
    //     title: 'Chat',
    //     href: '/kitchen/chat',
    // },
];

interface ChatProps {
    // Add any additional props your chat page might need
    tags: {
        label: string;
        emoji: string;
    }[];
    freeGenerations: number;
    flash: {
        success: {
            titles: string[],
            prompt: string,
            tags: string[]
        };
        error: string;
        message: string;
    };
}

export default function Chat({ tags, freeGenerations, flash }: ChatProps) {
    const [selectedTags, setSelectedTags] = React.useState<{ emoji: string; label: string; }[]>([]);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [showLoadingPlaceholders, setShowLoadingPlaceholders] = React.useState(false);
    const [selectedSuggestion, setSelectedSuggestion] = React.useState<string | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        prompt: '',
        tags: [] as string[],
    });

    const handleSelectedTagsChange = React.useCallback((newSelectedTags: { emoji: string; label: string; }[]) => {
        setSelectedTags(newSelectedTags);
    }, []);

    const handleSuggestionClick = React.useCallback((suggestion: string) => {
        setSelectedSuggestion(suggestion);
    }, []);

    const handleFormSubmit = (promptValue: string) => {
        // Console log the form data
        // console.log(data);

        setIsSubmitting(true);
        setShowLoadingPlaceholders(true);
        toast.success("Generating your recipe options...", {
            duration: 4000,
        });

        // Post to the submit route
        post(route('recipe-v2.submit'), {
            onSuccess: () => {
                console.log('Form submitted successfully');
            },
            onError: (errors) => {
                console.error('Form submission errors:', errors);
                toast.error("Failed to submit recipe request. Please try again.");
            },
            onFinish: () => {
                setIsSubmitting(false);
                setShowLoadingPlaceholders(false);
            }
        });
    };

    const handleFormSubmitEvent = (e: React.FormEvent) => {
        e.preventDefault();
        // The actual form submission will be handled by the PromptBox component
        // when it calls handleFormSubmit with the prompt value
    };

    useEffect(() => {
        if (flash.error) {
            toast.error(flash.error);
        }
        if (flash.message) {
            toast.success(flash.message);
        }
    }, [flash.error, flash.message]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            {/* Free Generations Banner */}
            {freeGenerations > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800 p-4 text-center -mt-6 -mx-8">
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-blue-600 dark:text-blue-200 font-medium">
                            <div className="flex items-center justify-center gap-2">
                                <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" /> {freeGenerations} free recipe{freeGenerations !== 1 ? 's' : ''} remaining
                            </div>
                        </span>
                    </div>
                </div>
            )}
            <div className="flex w-full flex-col bg-background dark:bg-[#212121]">
                <div className="w-full max-w-xl mx-auto flex flex-col gap-10 p-4 pt-8">
                    <p className="text-center text-5xl text-foreground">
                        Got a craving?
                    </p>
                    <Form onSubmit={handleFormSubmitEvent} method="post">
                        <div className="mt-auto space-y-4">
                            <PromptBox
                                className="bg-gray-100 dark:bg-gray-800"
                                selectedTags={selectedTags}
                                isSubmitting={isSubmitting}
                                processing={processing}
                                onFormSubmit={handleFormSubmit}
                                prompt={data.prompt }
                                setData={setData}
                                selectedSuggestion={selectedSuggestion}
                            />
                            <div className="space-y-4">
                            <CyclingTags
                                tags={tags}
                                onSelectedTagsChange={handleSelectedTagsChange}
                                setData={setData}
                                errors={errors}
                            />

                                {/* Loading Placeholders */}
                                {showLoadingPlaceholders && (
                                    <div className="space-y-4 mt-4">
                                        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
                                        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse w-4/5"></div>
                                        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse w-3/5"></div>
                                    </div>
                                )}

                                {flash.success && !isSubmitting && (
                                    <div className="space-y-2 mt-10">
                                        {flash.success.titles.map((suggestion, index) => (
                                            <SuggestionButton
                                                key={`${suggestion}-${index}`}
                                                suggestion={suggestion}
                                                index={index}
                                                selectedSuggestion={selectedSuggestion}
                                                onSuggestionClick={handleSuggestionClick}
                                                selectedTags={selectedTags}
                                                prompt={flash.success.prompt}
                                            />
                                        ))}

                                        {/* Regenerate link */}
                                        <div
                                            className={`flex items-center justify-center gap-3 py-2 transition-colors duration-200 ${
                                                selectedSuggestion
                                                    ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                                                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer'
                                            }`}
                                            onClick={() => {
                                                if (selectedSuggestion) return; // Prevent action if suggestion is selected

                                                // Regenerate suggestions with the same prompt and tags
                                                setIsSubmitting(true);
                                                setShowLoadingPlaceholders(true);
                                                post(route('recipe-v2.submit'), {
                                                    onSuccess: () => {
                                                        console.log('Suggestions regenerated successfully');
                                                    },
                                                    onError: (errors) => {
                                                        console.error('Regeneration errors:', errors);
                                                        toast.error("Failed to regenerate suggestions. Please try again.");
                                                    },
                                                    onFinish: () => {
                                                        setIsSubmitting(false);
                                                        setShowLoadingPlaceholders(false);
                                                    }
                                                });
                                            }}
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                                />
                                            </svg>
                                            <span className="text-base font-medium">Regenerate others like this</span>
                                        </div>
                                    </div>
                                )}

                            </div>
                        </div>
                    </Form>
                </div>
            </div>
        </AppLayout>
    );
}
