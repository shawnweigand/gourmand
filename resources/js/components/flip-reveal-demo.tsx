"use client";

import { useState } from "react";

import { FlipReveal, FlipRevealItem } from "@/components/ui/flip-reveal";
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
import { PlusIcon, Clock, Flame, Utensils, Star, X } from "lucide-react";
import { SourceBadge } from "@/components/ui/source-badge";
import { UserAvatars } from "@/components/ui/user-avatars";
import { AvatarGroupWithTooltips } from "@/components/ui/avatar-group-with-tooltip";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type ProductItem = {
    id: string;
    flipKey: string[];
    dietIds: string[];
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
};

// Helper function to generate flipKey arrays and diet IDs based on product properties
const generateFlipKeyAndDiets = (cookingTime: number, calories: number, isPopular: boolean, dietCount: number) => {
    const flipKey: string[] = [];

    // Add diet tags based on dietCount (using the same diet IDs from avatar-group-with-tooltip)
    const dietTags = ["vegan", "vegetarian", "keto", "dairy-free", "gluten-free"];
    const selectedDiets = dietTags.slice(0, dietCount);
    flipKey.push(...selectedDiets);

    // Add popular tag
    if (isPopular) {
        flipKey.push("popular");
    }

    // Add time-based tags
    if (cookingTime < 30) {
        flipKey.push("under-30-min");
    }

    // Add calorie-based tags
    if (calories < 500) {
        flipKey.push("under-500-cal");
    }

    return {
        flipKey,
        dietIds: selectedDiets
    };
};

const productData: ProductItem[] = [
    {
        id: "shirt-1",
        ...generateFlipKeyAndDiets(35, 485, true, 3),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Premium cotton shirt in classic style",
        cookingTime: 35,
        calories: 485,
        servings: 2,
        dietCount: 3,
        isPopular: true
    },
    {
        id: "goggles-1",
        ...generateFlipKeyAndDiets(42, 520, false, 1),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Professional sport goggles with anti-fog coating",
        cookingTime: 42,
        calories: 520,
        servings: 4,
        dietCount: 1,
        isPopular: false
    },
    {
        id: "shoes-1",
        ...generateFlipKeyAndDiets(28, 445, true, 4),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "High-performance running shoes with advanced cushioning",
        cookingTime: 28,
        calories: 445,
        servings: 1,
        dietCount: 4,
        isPopular: true
    },
    {
        id: "goggles-2",
        ...generateFlipKeyAndDiets(55, 575, false, 0),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Ultra-lightweight racing goggles for speed",
        cookingTime: 55,
        calories: 575,
        servings: 3,
        dietCount: 0,
        isPopular: false
    },
    {
        id: "shirt-2",
        ...generateFlipKeyAndDiets(33, 465, false, 2),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Casual denim shirt for weekend wear",
        cookingTime: 33,
        calories: 465,
        servings: 2,
        dietCount: 2,
        isPopular: false
    },
    {
        id: "shoes-2",
        ...generateFlipKeyAndDiets(47, 510, true, 5),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Professional basketball sneakers with ankle support",
        cookingTime: 47,
        calories: 510,
        servings: 4,
        dietCount: 5,
        isPopular: true
    },
    {
        id: "shirt-3",
        ...generateFlipKeyAndDiets(25, 420, false, 2),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Elegant formal dress shirt for business",
        cookingTime: 25,
        calories: 420,
        servings: 1,
        dietCount: 2,
        isPopular: false
    },
    {
        id: "shoes-3",
        ...generateFlipKeyAndDiets(58, 590, false, 3),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Rugged trail running shoes for outdoor adventures",
        cookingTime: 58,
        calories: 590,
        servings: 3,
        dietCount: 3,
        isPopular: false
    },
    {
        id: "goggles-3",
        ...generateFlipKeyAndDiets(39, 495, true, 1),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Competition-grade swimming goggles",
        cookingTime: 39,
        calories: 495,
        servings: 2,
        dietCount: 1,
        isPopular: true
    }
];

// Sample users data for the avatars
const sampleUsers = [
    { id: 1, name: "Sarah Chen", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face" },
    { id: 2, name: "Mike Johnson", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" },
    { id: 3, name: "Emma Wilson", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" },
    { id: 4, name: "David Brown", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" },
    { id: 5, name: "Lisa Garcia", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face" },
    { id: 6, name: "Tom Anderson", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face" },
];

export const FlipRevealDemo = () => {
    const [key, setKey] = useState("all");

    return (
        <div className="flex min-h-120 flex-col items-center gap-8">
            <ToggleGroup
                type="single"
                className="bg-background rounded-md border p-1"
                value={key}
                onValueChange={(e) => setKey(e)}>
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
            </ToggleGroup>
            <FlipReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8" keys={[key]} showClass="flex" hideClass="hidden">
                {productData.map((product) => (
                    <FlipRevealItem key={product.id} flipKey={product.flipKey}>
                        <MorphingDialog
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
                            >
                                <div className="relative">
                                    <MorphingDialogImage
                                        src={product.image}
                                        alt={product.alt}
                                        className="h-80 w-full object-cover"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <AvatarGroupWithTooltips selectedDiets={product.dietIds} />
                                    </div>
                                    {product.isPopular && (
                                        <div className="absolute top-3 right-3">
                                            <TooltipProvider delayDuration={300}>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <div className="bg-yellow-400 rounded-full p-2 shadow-lg">
                                                            <Star size={16} className="text-white fill-white" />
                                                        </div>
                                                    </TooltipTrigger>
                                                    <TooltipContent side="bottom" className="bg-black text-white font-medium [&>svg]:fill-black">
                                                        Popular
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-grow flex-col p-6">
                                    <div className="flex flex-row items-start justify-between mb-2">
                                        <SourceBadge
                                            displayText="HelloFresh"
                                            url="https://www.hellofresh.com/recipes/one-pot-pork-cannellini-kale-soup-63694f59bcf4f3708101fc13"
                                        />
                                        <button
                                            type="button"
                                            className="relative flex h-8 w-8 shrink-0 scale-100 select-none appearance-none items-center justify-center rounded-lg border border-zinc-950/10 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] dark:border-zinc-50/10 dark:bg-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-500"
                                            aria-label="Open dialog"
                                        >
                                            <PlusIcon size={14} />
                                        </button>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex-1 min-w-0">
                                            <MorphingDialogTitle className="text-zinc-950 dark:text-zinc-50 text-base font-semibold truncate">
                                                {product.title}
                                            </MorphingDialogTitle>
                                            <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400 text-sm truncate">
                                                {product.subtitle}
                                            </MorphingDialogSubtitle>
                                            <div className="flex items-center gap-3 mt-1">
                                                <div className="flex items-center gap-1.5">
                                                    <Clock size={16} className="text-zinc-500" />
                                                    <span className="text-sm text-zinc-500 font-bold">{product.cookingTime} min</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Flame size={16} className="text-orange-500" />
                                                    <span className="text-sm text-zinc-500 font-bold">{product.calories} cal</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Utensils size={16} className="text-zinc-500" />
                                                    <span className="text-sm text-zinc-500 font-bold">{product.servings} serving{product.servings !== 1 ? 's' : ''}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </MorphingDialogTrigger>
                            <MorphingDialogContainer>
                                <MorphingDialogContent
                                    style={{
                                        borderRadius: "24px",
                                    }}
                                    className="pointer-events-auto relative flex h-auto w-full flex-col overflow-visible border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 sm:w-[500px]"
                                >
                                <div className="relative h-full w-full">
                                    <MorphingDialogImage
                                        src={product.image}
                                        alt={product.alt}
                                        className="h-full w-full rounded-t-3xl"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <AvatarGroupWithTooltips selectedDiets={product.dietIds} />
                                    </div>
                                    {product.isPopular && (
                                        <div className="absolute top-4 right-4">
                                            <TooltipProvider delayDuration={300}>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <div className="bg-yellow-400 rounded-full p-2 shadow-lg">
                                                            <Star size={18} className="text-white fill-white" />
                                                        </div>
                                                    </TooltipTrigger>
                                                    <TooltipContent side="bottom" className="bg-black text-white font-medium [&>svg]:fill-black">
                                                        Popular
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </div>
                                    )}
                                </div>
                                    <div className="p-6">
                                        <div className="flex flex-row items-center justify-between mb-3">
                                            <SourceBadge
                                                displayText="HelloFresh"
                                                url="https://www.hellofresh.com/recipes/one-pot-pork-cannellini-kale-soup-63694f59bcf4f3708101fc13"
                                            />
                                            <MorphingDialogClose
                                                className="relative flex h-8 w-8 shrink-0 scale-100 select-none appearance-none items-center justify-center rounded-lg border border-zinc-950/10 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] dark:border-zinc-50/10 dark:bg-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-500 -mt-10"
                                                aria-label="Close dialog"
                                            >
                                                <X size={14} />
                                            </MorphingDialogClose>
                                        </div>
                                        <MorphingDialogTitle className="text-2xl text-zinc-950 dark:text-zinc-50">
                                            {product.title}
                                        </MorphingDialogTitle>
                                        <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400">
                                            {product.subtitle}
                                        </MorphingDialogSubtitle>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex items-center gap-2">
                                                <Clock size={18} className="text-zinc-500" />
                                                <span className="text-base text-zinc-500 font-bold">{product.cookingTime} min</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Flame size={18} className="text-orange-500" />
                                                <span className="text-base text-zinc-500 font-bold">{product.calories} cal</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Utensils size={18} className="text-zinc-500" />
                                                <span className="text-base text-zinc-500 font-bold">{product.servings} serving{product.servings !== 1 ? 's' : ''}</span>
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
                                                {product.description}
                                            </p>
                                            <div className="mt-4 overflow-visible">
                                                <UserAvatars
                                                    users={sampleUsers}
                                                    size={40}
                                                    maxVisible={4}
                                                    className="justify-start"
                                                    tooltipPlacement="top"
                                                />
                                            </div>
                                        </MorphingDialogDescription>
                                    </div>
                                </MorphingDialogContent>
                            </MorphingDialogContainer>
                        </MorphingDialog>
                    </FlipRevealItem>
                ))}
            </FlipReveal>
        </div>
    );
};

export default FlipRevealDemo;
