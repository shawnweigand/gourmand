import React, { useEffect } from "react";
import { useForm, Form, usePage } from "@inertiajs/react";
import { PromptBox } from "@/components/ui/prompt-box";
import { CyclingTags } from "@/components/ui/cycling-tags";
import AppLayout from "@/layouts/app-layout";
import { type BreadcrumbItem } from "@/types";
import { toast } from "sonner";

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
    flash: {
        success: string[];
        error: string;
        message: string;
    };
}

export default function Chat({ tags, flash }: ChatProps) {
    const [selectedTags, setSelectedTags] = React.useState<{ emoji: string; label: string; }[]>([]);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [showLoadingPlaceholders, setShowLoadingPlaceholders] = React.useState(false);

    const { data, setData, post, processing, reset } = useForm({
        prompt: '',
        tags: [] as string[],
    });

    const handleSelectedTagsChange = React.useCallback((newSelectedTags: { emoji: string; label: string; }[]) => {
        setSelectedTags(newSelectedTags);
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

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex min-h-screen w-full flex-col bg-background dark:bg-[#212121]">
                <div className="w-full max-w-xl mx-auto flex flex-col gap-10 p-4 pt-8">
                    <p className="text-center text-3xl text-foreground">
                        Whatcha feelin?
                    </p>
                    <Form onSubmit={handleFormSubmitEvent} method="post">
                        <div className="mt-auto space-y-4">
                            <PromptBox
                                className="bg-gray-100 dark:bg-gray-800"
                                selectedTags={selectedTags}
                                isSubmitting={isSubmitting}
                                processing={processing}
                                onFormSubmit={handleFormSubmit}
                                setData={setData}
                            />
                            <div className="space-y-4">
                                <CyclingTags
                                    tags={tags}
                                    onSelectedTagsChange={handleSelectedTagsChange}
                                    setData={setData}
                                />

                                {/* Loading Placeholders */}
                                {showLoadingPlaceholders && (
                                    <div className="space-y-3 mt-4">
                                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-4/5"></div>
                                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/5"></div>
                                    </div>
                                )}

                                {flash.success && !isSubmitting && (
                                    <div className="space-y-2 mt-10">
                                        {flash.success.map((suggestion, index) => (
                                            <button
                                                key={`${suggestion}-${index}`}
                                                className="w-full flex items-center justify-between p-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 text-left group"
                                                onClick={() => {
                                                    // Handle suggestion click - could navigate to recipe generation or copy to clipboard
                                                    console.log('Selected suggestion:', suggestion);
                                                }}
                                            >
                                                <span className="text-gray-900 dark:text-gray-100 font-medium text-sm">
                                                    {suggestion}
                                                </span>
                                                <svg
                                                    className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-200"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M9 5l7 7-7 7"
                                                    />
                                                </svg>
                                            </button>
                                        ))}

                                        {/* Regenerate link */}
                                        <div
                                            className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer transition-colors duration-200"
                                            onClick={() => {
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
                                                className="w-4 h-4"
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
                                            <span className="text-sm">Regenerate others like this</span>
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
