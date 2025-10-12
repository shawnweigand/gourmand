import React from "react";
import { cn } from "@/lib/utils";

interface Tag {
    emoji: string;
    label: string;
}

// Function to get 4 random tags from the provided tags
const getRandomTags = (tags?: Tag[]): Tag[] => {
    if (!tags || !Array.isArray(tags) || tags.length === 0) {
        return [];
    }
    const shuffled = [...tags].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4);
};

interface CyclingTagsProps {
    className?: string;
    tags?: {
        emoji: string;
        label: string;
    }[];
    onSelectedTagsChange?: (selectedTags: { emoji: string; label: string; }[]) => void;
    setData?: (key: keyof { prompt: string; tags: string[] }, value: any) => void;
    errors?: {
        tags?: string;
        prompt?: string;
    };
}

export const CyclingTags: React.FC<CyclingTagsProps> = React.memo(({ className, tags, onSelectedTagsChange, setData, errors }) => {
    const [currentTags, setCurrentTags] = React.useState<Tag[]>(getRandomTags(tags));
    const [selectedTags, setSelectedTags] = React.useState<Tag[]>([]);

    // Filter out selected tags from the available tags for cycling
    const availableTagsForCycling = React.useMemo(() => {
        if (!tags || !Array.isArray(tags)) return [];
        return tags.filter(tag =>
            !selectedTags.some(selected =>
                selected.emoji === tag.emoji && selected.label === tag.label
            )
        );
    }, [tags, selectedTags]);

    const handleTagClick = (tag: Tag) => {
        // Check if tag is already selected
        const isAlreadySelected = selectedTags.some(selected =>
            selected.emoji === tag.emoji && selected.label === tag.label
        );

        if (!isAlreadySelected) {
            setSelectedTags(prev => [...prev, tag]);
            // Immediately refresh the cycling tags with new random selection
            const newAvailableTags = tags?.filter(t =>
                !selectedTags.some(selected =>
                    selected.emoji === t.emoji && selected.label === t.label
                ) && !(t.emoji === tag.emoji && t.label === tag.label)
            ) || [];
            setCurrentTags(getRandomTags(newAvailableTags));
        }
    };

    const handleSelectedTagClick = (tagToRemove: Tag) => {
        setSelectedTags(prev => prev.filter(tag =>
            !(tag.emoji === tagToRemove.emoji && tag.label === tagToRemove.label)
        ));
        // Refresh cycling tags since a tag is now available again
        const newAvailableTags = tags?.filter(t =>
            !selectedTags.some(selected =>
                selected.emoji === t.emoji && selected.label === t.label
            ) || (t.emoji === tagToRemove.emoji && t.label === tagToRemove.label)
        ) || [];
        setCurrentTags(getRandomTags(newAvailableTags));
    };

    // Notify parent component when selected tags change
    React.useEffect(() => {
        onSelectedTagsChange?.(selectedTags);
    }, [selectedTags, onSelectedTagsChange]);

    // Update form data when selected tags change
    React.useEffect(() => {
        setData?.('tags', selectedTags.map(tag => tag.label));
    }, [selectedTags]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTags(getRandomTags(availableTagsForCycling));
        }, 5000); // Change every 5 seconds

        return () => clearInterval(interval);
    }, [availableTagsForCycling]);

    // Don't render anything if there are no tags
    if (!tags || !Array.isArray(tags) || tags.length === 0) {
        return null;
    }

    return (
        <>
            <style dangerouslySetInnerHTML={{
                __html: `
                    @keyframes slideUp {
                        0% {
                            opacity: 0;
                            transform: translateY(20px);
                        }
                        100% {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    .animate-slide-up {
                        animation: slideUp 500ms ease-out forwards;
                    }
                    .tag-clickable {
                        cursor: pointer;
                        transition: all 0.2s ease;
                    }
                    .tag-clickable:hover {
                        transform: translateY(-1px);
                        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    }
                    .tag-selected {
                        background-color: #3b82f6;
                        color: white;
                    }
                    .tag-selected:hover {
                        background-color: #2563eb;
                    }
                `
            }} />

            {/* Selected Tags Line */}
            {selectedTags.length > 0 && (
                <div className={cn("flex flex-wrap gap-2 justify-center mb-4", className)}>
                    {selectedTags.map((tag, index) => (
                        <div
                            key={`selected-${tag.emoji}-${tag.label}-${index}`}
                            onClick={() => handleSelectedTagClick(tag)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white rounded-full text-sm font-medium transition-all duration-300 tag-clickable tag-selected"
                        >
                            <span className="text-base">{tag.emoji}</span>
                            <span>{tag.label}</span>
                        </div>
                    ))}
                </div>
            )}

            {/* Error message */}
            {errors?.prompt && (
                <p className="text-center text-red-500 dark:text-red-400 mb-3 text-sm">
                    {errors.prompt}
                </p>
            )}

            {/* Help text when no tags are selected */}
            {selectedTags.length === 0 && (
                <p className="text-center text-gray-500 dark:text-gray-400 mb-3 text-md">
                    Or start by selecting options 👇
                </p>
            )}

            {/* Cycling Tags Line */}
            {availableTagsForCycling.length > 0 && (
                <div className={cn("flex flex-wrap gap-2 justify-center", className)}>
                    {currentTags.map((tag, index) => (
                        <div
                            key={`${tag.emoji}-${tag.label}-${Date.now()}-${index}`}
                            onClick={() => handleTagClick(tag)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300 transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-700 animate-slide-up tag-clickable"
                            style={{
                                animationDelay: `${index * 100}ms`,
                                animationDuration: '500ms',
                                animationFillMode: 'both'
                            }}
                        >
                            <span className="text-base">{tag.emoji}</span>
                            <span className="font-medium">{tag.label}</span>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
});
