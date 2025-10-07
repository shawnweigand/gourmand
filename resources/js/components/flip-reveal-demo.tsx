"use client";

import { useState, useEffect, useMemo, useCallback } from "react";

import { FlipReveal, FlipRevealItem } from "@/components/ui/flip-reveal";
import { RecipeV2Card } from "@/components/recipe-v2-card";
import { ComponentProps, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Flip from "gsap/Flip";

gsap.registerPlugin(Flip);
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogClose,
  MorphingDialogDescription,
  MorphingDialogContainer,
} from "@/components/ui/morphing-dialog";
import { PlusIcon, Clock, Flame, Utensils, Star, X, BadgeCheck, Bookmark } from "lucide-react";
import { SourceBadge } from "@/components/ui/source-badge";
import { UserAvatars } from "@/components/ui/user-avatars";
import { AvatarGroupWithTooltips } from "@/components/ui/avatar-group-with-tooltip";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { FlipButton } from "@/components/ui/flip-button";
import { Link, router } from "@inertiajs/react";
import NutritionPieChart from "@/components/nutrition-pie-chart";
import { toast } from "sonner";



// Helper function to generate flipKey arrays and diet IDs based on product properties
const generateFlipKeyAndDiets = (cookingTime: number, calories: number, protein: number, spice: number, dietCount: number) => {
    const flipKey: string[] = [];

    // Add diet tags based on dietCount (using the same diet IDs from avatar-group-with-tooltip)
    const dietTags = ["vegan", "vegetarian", "keto", "dairy-free", "gluten-free"];
    const selectedDiets = dietTags.slice(0, dietCount);
    flipKey.push(...selectedDiets);

    // Add spice-based tags
    if (spice >= 4) {
        flipKey.push("very-spicy");
    } else if (spice >= 2) {
        flipKey.push("spicy");
    }

    // Add time-based tags
    if (cookingTime < 30) {
        flipKey.push("under-30-min");
    }

    // Add calorie-based tags
    if (calories < 500) {
        flipKey.push("under-500-cal");
    }

    // Add protein-based tags
    if (protein > 30) {
        flipKey.push("high-protein");
    }

    return {
        flipKey,
        dietIds: selectedDiets
    };
};


// Custom FlipReveal component that can disable initial animation
type FlipRevealWithAnimationProps = {
    keys: string[];
    showClass?: string;
    hideClass?: string;
    enableAnimation?: boolean;
    savedRecipes?: Set<string>;
    savedRecipeUuids?: Set<string>;
} & ComponentProps<"div">;

const FlipRevealWithAnimation = ({ keys, hideClass = "", showClass = "", enableAnimation = true, savedRecipes, savedRecipeUuids, ...props }: FlipRevealWithAnimationProps) => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);

    const isShow = useCallback((key: string | null, recipeSlug?: string, recipeUuid?: string) => {
        if (!key) return false;
        if (keys.includes("all")) return true;

        // Check if recipe is saved when saved filter is active
        if (keys.includes("saved")) {
            if (recipeSlug && savedRecipes && savedRecipes.has(recipeSlug)) {
                // Regular recipe is saved
            } else if (recipeUuid && savedRecipeUuids && savedRecipeUuids.has(recipeUuid)) {
                // RecipeV2 is saved
            } else {
                return false;
            }
        }

        // Split the comma-separated flipKey back into an array
        const flipKeyArray = key.split(',');

        // Filter out "saved" from keys since we handle it separately above
        const otherKeys = keys.filter(filterKey => filterKey !== "saved");

        // If no other keys selected (only "saved"), show all saved recipes
        if (otherKeys.length === 0) {
            return keys.includes("saved") && (
                (recipeSlug && savedRecipes && savedRecipes.has(recipeSlug)) ||
                (recipeUuid && savedRecipeUuids && savedRecipeUuids.has(recipeUuid))
            );
        }

        // Check if ALL selected filter keys (excluding saved) are present in the flipKey array
        return otherKeys.every(filterKey => flipKeyArray.includes(filterKey));
    }, [keys, savedRecipes, savedRecipeUuids]);

    useGSAP(
        () => {
            if (!wrapperRef.current) return;

            const items = gsap.utils.toArray<HTMLDivElement>(["[data-flip]"]);

            if (enableAnimation) {
                const state = Flip.getState(items);

                items.forEach((item) => {
                    const key = item.getAttribute("data-flip");
                    const recipeSlug = item.getAttribute("data-recipe-slug");
                    const recipeUuid = item.getAttribute("data-recipe-id");
                    if (isShow(key, recipeSlug || undefined, recipeUuid || undefined)) {
                        item.classList.add(showClass);
                        item.classList.remove(hideClass);
                    } else {
                        item.classList.remove(showClass);
                        item.classList.add(hideClass);
                    }
                });

                Flip.from(state, {
                    duration: 0.6,
                    scale: true,
                    ease: "power1.inOut",
                    stagger: 0.05,
                    absolute: true,
                    onEnter: (elements) =>
                        gsap.fromTo(
                            elements,
                            { opacity: 0, scale: 0 },
                            {
                                opacity: 1,
                                scale: 1,
                                duration: 0.8,
                            },
                        ),
                    onLeave: (elements) => gsap.to(elements, { opacity: 0, scale: 0, duration: 0.8 }),
                });
            } else {
                // No animation - just set classes immediately
                items.forEach((item) => {
                    const key = item.getAttribute("data-flip");
                    const recipeSlug = item.getAttribute("data-recipe-slug");
                    const recipeUuid = item.getAttribute("data-recipe-id");
                    if (isShow(key, recipeSlug || undefined, recipeUuid || undefined)) {
                        item.classList.add(showClass);
                        item.classList.remove(hideClass);
                    } else {
                        item.classList.remove(showClass);
                        item.classList.add(hideClass);
                    }
                });
            }
        },
        { scope: wrapperRef, dependencies: [isShow, enableAnimation, showClass, hideClass] },
    );

    return <div {...props} ref={wrapperRef} />;
};

interface FlipRevealDemoProps {
    recipes: App.Data.RecipeData[];
    recipesV2?: App.Data.RecipeV2.RecipeV2Data[];
    userSavedRecipeSlugs: string[];
    userSavedRecipeUuids?: string[];
    searchQuery?: string;
}

export const FlipRevealDemo = ({ recipes, recipesV2 = [], userSavedRecipeSlugs, userSavedRecipeUuids = [], searchQuery = '' }: FlipRevealDemoProps) => {
    const [selectedKeys, setSelectedKeys] = useState<string[]>(["all"]);
    const [hasInteracted, setHasInteracted] = useState<boolean>(false);
    const [savedRecipes, setSavedRecipes] = useState<Set<string>>(new Set(userSavedRecipeSlugs));
    const [savedRecipeUuids, setSavedRecipeUuids] = useState<Set<string>>(new Set(userSavedRecipeUuids));
    const [stateRecipes, setStateRecipes] = useState<App.Data.RecipeData[]>(recipes);

    // Sync state when props change
    useEffect(() => {
        setStateRecipes(recipes);
    }, [recipes]);

    useEffect(() => {
        setSavedRecipes(prev => {
            const newSet = new Set(userSavedRecipeSlugs);
            // Only update if the sets are different
            if (prev.size !== newSet.size || ![...prev].every(item => newSet.has(item))) {
                return newSet;
            }
            return prev;
        });
    }, [userSavedRecipeSlugs]);

    useEffect(() => {
        setSavedRecipeUuids(prev => {
            const newSet = new Set(userSavedRecipeUuids);
            // Only update if the sets are different
            if (prev.size !== newSet.size || ![...prev].every(item => newSet.has(item))) {
                return newSet;
            }
            return prev;
        });
    }, [userSavedRecipeUuids]);

    const handleToggleSave = useCallback((recipeSlug: string, event: React.MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();

        const wasAlreadySaved = savedRecipes.has(recipeSlug);

        // Find the recipe title for the toast message
        const recipe = stateRecipes.find(r => r.slug === recipeSlug);
        const recipeTitle = recipe?.title || 'Recipe';

        // Optimistically update the UI
        setSavedRecipes(prev => {
            const newSet = new Set(prev);
            if (newSet.has(recipeSlug)) {
                newSet.delete(recipeSlug);
            } else {
                newSet.add(recipeSlug);
            }
            return newSet;
        });

        // Show immediate toast feedback
        if (wasAlreadySaved) {
            toast.success(`${recipeTitle} removed from saved recipes`, {
                description: "You can add it back anytime",
                duration: 3000,
            });
        } else {
            toast.success(`${recipeTitle} saved!`, {
                description: "Added to your recipe book",
                duration: 3000,
            });
        }

        router.post(route('recipes.toggle-save', recipeSlug), {}, {
            preserveState: true,
            preserveScroll: true,
            only: ['userSavedRecipeSlugs'],
            onError: (errors) => {
                // Revert the optimistic update on error
                setSavedRecipes(prev => {
                    const newSet = new Set(prev);
                    if (newSet.has(recipeSlug)) {
                        newSet.delete(recipeSlug);
                    } else {
                        newSet.add(recipeSlug);
                    }
                    return newSet;
                });

                // Show error toast
                toast.error('Something went wrong', {
                    description: 'Failed to update recipe. Please try again.',
                    duration: 4000,
                });

                console.error('Failed to toggle save status:', errors);
            }
        });
    }, [savedRecipes, stateRecipes]);

    const handleToggleSaveV2 = useCallback((recipeUuid: string, event: React.MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();

        const wasAlreadySaved = savedRecipeUuids.has(recipeUuid);

        // Find the recipe title for the toast message
        const recipe = recipesV2.find(r => r.uuid === recipeUuid);
        const recipeTitle = recipe?.title || 'Recipe';

        // Optimistically update the UI
        setSavedRecipeUuids(prev => {
            const newSet = new Set(prev);
            if (newSet.has(recipeUuid)) {
                newSet.delete(recipeUuid);
            } else {
                newSet.add(recipeUuid);
            }
            return newSet;
        });

        // Show immediate toast feedback
        if (wasAlreadySaved) {
            toast.success(`${recipeTitle} removed from saved recipes`, {
                description: "You can add it back anytime",
                duration: 3000,
            });
        } else {
            toast.success(`${recipeTitle} saved!`, {
                description: "Added to your recipe book",
                duration: 3000,
            });
        }

        router.post(route('recipe-v2.toggle-save', { recipe: recipeUuid }), {}, {
            preserveState: true,
            preserveScroll: true,
            only: ['userSavedRecipeUuids'],
            onError: (errors) => {
                // Revert the optimistic update on error
                setSavedRecipeUuids(prev => {
                    const newSet = new Set(prev);
                    if (newSet.has(recipeUuid)) {
                        newSet.delete(recipeUuid);
                    } else {
                        newSet.add(recipeUuid);
                    }
                    return newSet;
                });

                // Show error toast
                toast.error('Something went wrong', {
                    description: 'Failed to update recipe. Please try again.',
                    duration: 4000,
                });

                console.error('Failed to toggle save status:', errors);
            }
        });
    }, [savedRecipeUuids, recipesV2]);

    const handleToggleGroupChange = useCallback((keys: string[]) => {
        setHasInteracted(true);

        // If "all" is being toggled on, clear other selections
        if (keys.includes("all") && !selectedKeys.includes("all")) {
            setSelectedKeys(["all"]);
        }
        // If other keys are being selected and "all" was previously selected, remove "all"
        else if (keys.length > 0 && keys.includes("all") && selectedKeys.includes("all") && keys.length > 1) {
            setSelectedKeys(keys.filter(key => key !== "all"));
        }
        // If no keys selected, default to "all"
        else if (keys.length === 0) {
            setSelectedKeys(["all"]);
        }
        // Normal case: just update the selected keys
        else {
            setSelectedKeys(keys);
        }
    }, [selectedKeys]);

    return (
        <div className="flex min-h-120 flex-col items-center gap-8">
            <ToggleGroup
                type="multiple"
                className="bg-background rounded-md border p-1"
                value={selectedKeys}
                onValueChange={handleToggleGroupChange}>
                <ToggleGroupItem value="saved" className="sm:px-4">
                    <Bookmark className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="all" className="sm:px-4">
                    All
                </ToggleGroupItem>
                <ToggleGroupItem value="popular" className="sm:px-4">
                    Popular
                </ToggleGroupItem>
                <ToggleGroupItem value="under-30-min" className="sm:px-4">
                    &lt; 30 min
                </ToggleGroupItem>
                <ToggleGroupItem value="under-500-cal" className="sm:px-4">
                    &lt; 500 cal
                </ToggleGroupItem>
                <ToggleGroupItem value="vegan" className="sm:px-4">
                    Vegan
                </ToggleGroupItem>
                <ToggleGroupItem value="vegetarian" className="sm:px-4">
                    Vegetarian
                </ToggleGroupItem>
                <ToggleGroupItem value="keto" className="sm:px-4">
                    Keto
                </ToggleGroupItem>
                <ToggleGroupItem value="dairy-free" className="sm:px-4">
                    Dairy-Free
                </ToggleGroupItem>
                <ToggleGroupItem value="gluten-free" className="sm:px-4">
                    Gluten-Free
                </ToggleGroupItem>
                <ToggleGroupItem value="high-protein" className="sm:px-4">
                    High Protein
                </ToggleGroupItem>
                <ToggleGroupItem value="spicy" className="sm:px-4">
                    Spicy
                </ToggleGroupItem>
                <ToggleGroupItem value="very-spicy" className="sm:px-4">
                    Very Spicy
                </ToggleGroupItem>
                <ToggleGroupItem value="draft" className="sm:px-4">
                    Draft
                </ToggleGroupItem>
            </ToggleGroup>
            <FlipRevealWithAnimation className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8" keys={selectedKeys} showClass="flex" hideClass="hidden" enableAnimation={hasInteracted} savedRecipes={savedRecipes} savedRecipeUuids={savedRecipeUuids}>
                {/* RecipeV2 Cards - Custom Recipes */}
                {recipesV2.map((recipe) => {
                    const isSaved = savedRecipeUuids.has(recipe.uuid);

                    // Generate flip key for filtering compatibility
                    const flipKey = ['recipev2'];
                    if (recipe.attributes?.diet) {
                        const dietKey = Object.keys(recipe.attributes.diet)[0];
                        if (dietKey) {
                            flipKey.push(dietKey.toLowerCase());
                        }
                    }
                    if (recipe.cook_time < 30) {
                        flipKey.push('under-30-min');
                    }
                    if (recipe.calories && recipe.calories < 500) {
                        flipKey.push('under-500-cal');
                    }
                    if (recipe.protein && recipe.protein > 30) {
                        flipKey.push('high-protein');
                    }
                    if (recipe.attributes?.spice_level) {
                        const spiceKey = Object.keys(recipe.attributes.spice_level)[0];
                        if (spiceKey === 'very-spicy') {
                            flipKey.push('very-spicy');
                        } else if (spiceKey === 'spicy') {
                            flipKey.push('spicy');
                        }
                    }
                    if (recipe.is_draft) {
                        flipKey.push('draft');
                    }
                    return (
                        <FlipRevealItem key={`v2-${recipe.uuid}`} flipKey={flipKey.join(',')} data-recipe-id={recipe.uuid}>
                            <RecipeV2Card
                                recipe={recipe}
                                isSaved={isSaved}
                                onToggleSave={handleToggleSaveV2}
                            />
                        </FlipRevealItem>
                    );
                })}

                {/* Regular Recipe Cards */}
                {stateRecipes.map((recipe) => {
                    const { flipKey, dietIds } = generateFlipKeyAndDiets(
                        recipe.ready_in_minutes,
                        recipe.nutrition.calories,
                        recipe.nutrition.protein,
                        recipe.spice,
                        recipe.diets.length
                    );
                    const isSaved = savedRecipes.has(recipe.slug);

                    return (
                    <FlipRevealItem key={recipe.slug} flipKey={flipKey} data-recipe-slug={recipe.slug}>
                        {/* <MorphingDialog
                            transition={{
                                type: "spring",
                                bounce: 0.05,
                                duration: 0.25,
                            }}
                        >
                            <MorphingDialogTrigger
                                style={{
                                    borderRadius: "16px",
                                }}
                                className="flex w-full flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900"
                            > */}
                            <Link
                                href={route('recipes.show', recipe.slug)}
                                className="flex w-full flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 rounded-2xl hover:shadow-lg transition-shadow duration-200"
                            >
                                <div className="relative">
                                    <img
                                        src={recipe.image}
                                        alt={recipe.title}
                                        className="h-80 w-full object-cover"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <AvatarGroupWithTooltips selectedDiets={dietIds} />
                                    </div>
                                </div>
                                <div className="flex flex-grow flex-col p-6 relative">
                                    <div className="flex flex-row items-start justify-between mb-2">
                                        {recipe.source_type && recipe.source_url && (
                                            <SourceBadge
                                                displayText={recipe.source_type}
                                                url={recipe.source_url}
                                            />
                                        )}
                                        <div className="flex items-center gap-2">
                                            <TooltipProvider delayDuration={300}>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <button
                                                            onClick={(e) => handleToggleSave(recipe.slug, e)}
                                                            className="transition-transform hover:scale-105 active:scale-95"
                                                        >
                                                            {isSaved ? (
                                                                <div className="bg-red-500 rounded-full p-2 shadow-lg">
                                                                    <Bookmark size={14} className="text-white fill-white" />
                                                                </div>
                                                            ) : (
                                                                <div className="bg-gray-200 dark:bg-gray-700 rounded-full p-2 shadow-lg">
                                                                    <Bookmark size={14} className="text-gray-600 dark:text-gray-300" />
                                                                </div>
                                                            )}
                                                        </button>
                                                    </TooltipTrigger>
                                                    <TooltipContent side="bottom" className="bg-black text-white font-medium [&>svg]:fill-black">
                                                        {isSaved ? 'Saved' : 'Save Recipe'}
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        <button
                                            type="button"
                                            className="relative flex h-8 w-8 shrink-0 scale-100 select-none appearance-none items-center justify-center rounded-lg border border-zinc-950/10 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] dark:border-zinc-50/10 dark:bg-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-500"
                                            aria-label="Open dialog"
                                        >
                                            <PlusIcon size={14} />
                                        </button>
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-zinc-950 dark:text-zinc-50 text-base font-semibold truncate">
                                                {recipe.title}
                                            </h3>
                                            <p className="text-zinc-700 dark:text-zinc-400 text-sm truncate">
                                                {recipe.subtitle}
                                            </p>
                                            <div className="flex items-center gap-3 mt-1">
                                                <div className="flex items-center gap-1.5">
                                                    <Clock size={16} className="text-zinc-500" />
                                                    <span className="text-sm text-zinc-500 font-bold">{recipe.ready_in_minutes} min</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Flame size={16} className="text-orange-500" />
                                                    <span className="text-sm text-zinc-500 font-bold">{recipe.nutrition.calories} cal</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Utensils size={16} className="text-zinc-500" />
                                                    <span className="text-sm text-zinc-500 font-bold">{recipe.servings} serving{recipe.servings !== 1 ? 's' : ''}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                            {/* <MorphingDialogContainer>
                                <MorphingDialogContent
                                    style={{
                                        borderRadius: "24px",
                                    }}
                                    className="pointer-events-auto relative flex h-auto w-full flex-col overflow-visible border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 sm:w-[500px]"
                                >
                                <div className="relative h-full w-full group">
                                    <MorphingDialogImage
                                        src={recipe.image}
                                        alt={recipe.title}
                                        className="h-full w-full rounded-t-3xl"
                                    />
                                    {/* Nutrition overlay on hover */}
                                    {/* <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-t-3xl z-30">
                                        <div className="w-72 h-72">
                                            <NutritionPieChart
                                                nutrition={{
                                                    calories: recipe.nutrition.calories,
                                                    protein: recipe.nutrition.protein,
                                                    carbs: recipe.nutrition.carbs,
                                                    fat: recipe.nutrition.fat
                                                }}
                                                showTitle={false}
                                                compact={true}
                                                className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm border-0 shadow-lg"
                                            />
                                        </div>
                                    </div>
                                    <div className="absolute top-4 left-4 z-20">
                                        <AvatarGroupWithTooltips selectedDiets={dietIds} />
                                    </div>
                                </div>
                                    <div className="p-6 relative">
                                        <div className="flex flex-row items-center justify-between mb-3">
                                            {recipe.source_type && recipe.source_url && (
                                                <SourceBadge
                                                    displayText={recipe.source_type}
                                                    url={recipe.source_url}
                                                />
                                            )}
                                            <div className="flex items-center gap-10">
                                                <TooltipProvider delayDuration={300}>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <button
                                                                onClick={(e) => handleToggleSave(recipe.slug, e)}
                                                                className="transition-transform hover:scale-105 active:scale-95"
                                                            >
                                                                {isSaved ? (
                                                                    <div className="bg-red-500 rounded-full p-2 shadow-lg">
                                                                        <Bookmark size={16} className="text-white fill-white" />
                                                                    </div>
                                                                ) : (
                                                                    <div className="bg-gray-200 dark:bg-gray-700 rounded-full p-2 shadow-lg">
                                                                        <Bookmark size={16} className="text-gray-600 dark:text-gray-300" />
                                                                    </div>
                                                                )}
                                                            </button>
                                                        </TooltipTrigger>
                                                        <TooltipContent side="bottom" className="bg-black text-white font-medium [&>svg]:fill-black">
                                                            {isSaved ? 'Saved' : 'Save Recipe'}
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                            <MorphingDialogClose
                                                    className="relative flex h-8 w-8 shrink-0 scale-100 select-none appearance-none items-center justify-center rounded-lg border border-zinc-950/10 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] dark:border-zinc-50/10 dark:bg-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-500 -mt-12"
                                                aria-label="Close dialog"
                                            >
                                                <X size={14} />
                                            </MorphingDialogClose>
                                            </div>
                                        </div>
                                        <MorphingDialogTitle className="text-2xl text-zinc-950 dark:text-zinc-50">
                                            {recipe.title}
                                        </MorphingDialogTitle>
                                        <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400">
                                            {recipe.subtitle}
                                        </MorphingDialogSubtitle>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex items-center gap-2">
                                                <Clock size={18} className="text-zinc-500" />
                                                <span className="text-base text-zinc-500 font-bold">{recipe.ready_in_minutes} min</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Flame size={18} className="text-orange-500" />
                                                <span className="text-base text-zinc-500 font-bold">{recipe.nutrition.calories} cal</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Utensils size={18} className="text-zinc-500" />
                                                <span className="text-base text-zinc-500 font-bold">{recipe.servings} serving{recipe.servings !== 1 ? 's' : ''}</span>
                                            </div>
                                        </div>
                                        <MorphingDialogDescription
                                            disableLayoutAnimation
                                            variants={{
                                                initial: { opacity: 0, scale: 0.8, y: 100 },
                                                animate: { opacity: 1, scale: 1, y: 0 },
                                                exit: { opacity: 0, scale: 0.8, y: 100 },
                                            }}
                                        >
                                            <p className="mt-2 text-zinc-500 dark:text-zinc-500">
                                                {recipe.description}
                                            </p>
                                            <div className="mt-4 flex gap-6 overflow-visible">
                                                <div className="flex-1">
                                                    <UserAvatars
                                                        users={recipe.ingredients.map((ingredient, idx) => ({
                                                            id: idx + 1,
                                                            name: ingredient.name,
                                                            image: ingredient.image
                                                        }))}
                                                        size={60}
                                                        maxVisible={4}
                                                        className="justify-start"
                                                        tooltipPlacement="top"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <UserAvatars
                                                        users={recipe.equipment.map((equipment, idx) => ({
                                                            id: idx + 1,
                                                            name: equipment.name,
                                                            image: equipment.image
                                                        }))}
                                                        size={60}
                                                        maxVisible={4}
                                                        className="justify-start"
                                                        tooltipPlacement="top"
                                                    />
                                                </div>
                                            </div>
                                            <div className="mt-6 flex justify-center">
                                                <Link href={route('recipes.show', recipe.slug)}>
                                                    <FlipButton
                                                        frontText="Let's cook!"
                                                        backText="Grab your apron"
                                                        className="h-12 px-8 text-base font-semibold"
                                                    />
                                                </Link>
                                            </div>
                                        </MorphingDialogDescription>
                                    </div>
                                </MorphingDialogContent>
                            </MorphingDialogContainer>
                        </MorphingDialog> */}
                    </FlipRevealItem>
                    );
                })}
            </FlipRevealWithAnimation>
        </div>
    );
};

export default FlipRevealDemo;
