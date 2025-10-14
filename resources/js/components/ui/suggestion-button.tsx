import React from "react";
import { useForm } from "@inertiajs/react";
import { toast } from "sonner";

interface SuggestionButtonProps {
    suggestion: string;
    index: number;
    selectedSuggestion: string | null;
    onSuggestionClick: (suggestion: string) => void;
    selectedTags: { emoji: string; label: string; }[];
    prompt: string;
}

export function SuggestionButton({ suggestion, index, selectedSuggestion, onSuggestionClick, selectedTags, prompt }: SuggestionButtonProps) {
    const { post, processing } = useForm({
        title: suggestion,
        prompt: prompt,
        tags: selectedTags
    });

    const handleClick = () => {
        console.log('Selected suggestion:', suggestion);
        onSuggestionClick(suggestion);
        post(route('recipe-v2.generate-recipe'), {
            onSuccess: () => {
                console.log('Recipe generated successfully');
            },
            onError: (errors) => {
                console.error('Recipe generation errors:', errors);
                toast.error("Failed to generate recipe. Please try again.");
            }
        });
    };

    const isSelected = selectedSuggestion === suggestion;

    return (
        <button
            key={`${suggestion}-${index}`}
            className={`w-full flex items-center justify-between p-4 rounded-xl transition-colors duration-200 text-left group disabled:opacity-50 disabled:cursor-not-allowed ${
                isSelected
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
            onClick={handleClick}
            disabled={processing || (selectedSuggestion !== null && !isSelected)}
        >
            <span className="text-gray-900 dark:text-gray-100 font-medium text-base">
                {processing ? 'Generating...' : suggestion}
            </span>
            {processing ? (
                <svg
                    className="w-5 h-5 text-gray-400 animate-spin"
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
            ) : (
                <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-200"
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
            )}
        </button>
    );
}
