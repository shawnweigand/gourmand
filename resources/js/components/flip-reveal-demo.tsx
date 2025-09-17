"use client";

import { useState } from "react";

import { FlipReveal, FlipRevealItem } from "@/components/ui/flip-reveal";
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
import { PlusIcon, Clock, Flame, Utensils, Star, X } from "lucide-react";
import { SourceBadge } from "@/components/ui/source-badge";
import { UserAvatars } from "@/components/ui/user-avatars";
import { AvatarGroupWithTooltips } from "@/components/ui/avatar-group-with-tooltip";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { FlipButton } from "@/components/ui/flip-button";
import { Link } from "@inertiajs/react";
import NutritionPieChart from "@/components/nutrition-pie-chart";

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
    protein: number;
    carbs: number;
    fat: number;
    servings: number;
    dietCount: number;
    isPopular: boolean;
    ingredientCount: number;
    ingredients: Array<{ id: number; name: string; image: string }>;
    equipmentCount: number;
    equipment: Array<{ id: number; name: string; image: string }>;
};

// Sample ingredients data
const sampleIngredients = [
    { id: 1, name: "Ground Pork", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=150&h=150&fit=crop&crop=face" },
    { id: 2, name: "Cannellini Beans", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=150&h=150&fit=crop&crop=face" },
    { id: 3, name: "Kale", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face" },
    { id: 4, name: "Carrots", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=150&h=150&fit=crop&crop=face" },
    { id: 5, name: "Lemon", image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face" },
    { id: 6, name: "Onion", image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=150&h=150&fit=crop&crop=face" },
    { id: 7, name: "Garlic", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=150&h=150&fit=crop&crop=face" },
    { id: 8, name: "Tomatoes", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=150&h=150&fit=crop&crop=face" },
    { id: 9, name: "Chicken", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=150&h=150&fit=crop&crop=face" },
    { id: 10, name: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=150&h=150&fit=crop&crop=face" },
    { id: 11, name: "Spinach", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=150&h=150&fit=crop&crop=face" },
    { id: 12, name: "Mushrooms", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=150&h=150&fit=crop&crop=face" },
    { id: 13, name: "Bell Peppers", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=150&h=150&fit=crop&crop=face" },
    { id: 14, name: "Zucchini", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=150&h=150&fit=crop&crop=face" },
    { id: 15, name: "Broccoli", image: "https://images.unsplash.com/photo-1584270354949-c2b022b2e76c?w=150&h=150&fit=crop&crop=face" },
];

// Sample equipment data
const sampleEquipment = [
    { id: 1, name: "Large Pot", image: "https://spoonacular.com/cdn/equipment_100x100/pot.jpg" },
    { id: 2, name: "Cutting Board", image: "https://spoonacular.com/cdn/equipment_100x100/cutting-board.jpg" },
    { id: 3, name: "Chef's Knife", image: "https://spoonacular.com/cdn/equipment_100x100/chefs-knife.jpg" },
    { id: 5, name: "Measuring Cups", image: "https://spoonacular.com/cdn/equipment_100x100/measuring-cup.jpg" },
    { id: 6, name: "Strainer", image: "https://spoonacular.com/cdn/equipment_100x100/colander.jpg" },
    { id: 7, name: "Ladle", image: "https://spoonacular.com/cdn/equipment_100x100/ladle.jpg" },
    { id: 8, name: "Garlic Press", image: "https://spoonacular.com/cdn/equipment_100x100/garlic-press.jpg" },
    { id: 9, name: "Can Opener", image: "https://spoonacular.com/cdn/equipment_100x100/can-opener.jpg" },
    { id: 10, name: "Mixing Bowl", image: "https://spoonacular.com/cdn/equipment_100x100/mixing-bowl.jpg" },
    { id: 11, name: "Whisk", image: "https://spoonacular.com/cdn/equipment_100x100/whisk.jpg" },
    { id: 12, name: "Tongs", image: "https://spoonacular.com/cdn/equipment_100x100/tongs.jpg" },
    { id: 13, name: "Spatula", image: "https://spoonacular.com/cdn/equipment_100x100/spatula.jpg" },
    { id: 14, name: "Grater", image: "https://spoonacular.com/cdn/equipment_100x100/grater.jpg" },
    { id: 15, name: "Peeler", image: "https://spoonacular.com/cdn/equipment_100x100/peeler.jpg" },
];

// Helper function to generate unique ingredients for each recipe
const generateIngredients = (recipeId: string, count: number) => {
    // Use recipe ID to create a deterministic seed for consistent ingredient selection
    const seed = recipeId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const shuffled = [...sampleIngredients].sort((a, b) => {
        const aHash = (a.id + seed) % sampleIngredients.length;
        const bHash = (b.id + seed) % sampleIngredients.length;
        return aHash - bHash;
    });
    return shuffled.slice(0, count);
};

// Helper function to generate unique equipment for each recipe
const generateEquipment = (recipeId: string, count: number) => {
    // Use recipe ID to create a deterministic seed for consistent equipment selection
    const seed = recipeId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const shuffled = [...sampleEquipment].sort((a, b) => {
        const aHash = (a.id + seed) % sampleEquipment.length;
        const bHash = (b.id + seed) % sampleEquipment.length;
        return aHash - bHash;
    });
    return shuffled.slice(0, count);
};

// Helper function to generate flipKey arrays and diet IDs based on product properties
const generateFlipKeyAndDiets = (cookingTime: number, calories: number, protein: number, isPopular: boolean, dietCount: number) => {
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

    // Add protein-based tags
    if (protein > 30) {
        flipKey.push("high-protein");
    }

    return {
        flipKey,
        dietIds: selectedDiets
    };
};

const productData: ProductItem[] = [
    {
        id: "shirt-1",
        ...generateFlipKeyAndDiets(35, 485, 32, true, 3),
        ingredientCount: 8,
        ingredients: generateIngredients("shirt-1", 8),
        equipmentCount: 5,
        equipment: generateEquipment("shirt-1", 5),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Premium cotton shirt in classic style",
        cookingTime: 35,
        calories: 485,
        protein: 32,
        carbs: 45,
        fat: 18,
        servings: 2,
        dietCount: 3,
        isPopular: true
    },
    {
        id: "goggles-1",
        ...generateFlipKeyAndDiets(42, 520, 28, false, 1),
        ingredientCount: 6,
        ingredients: generateIngredients("goggles-1", 6),
        equipmentCount: 4,
        equipment: generateEquipment("goggles-1", 4),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Professional sport goggles with anti-fog coating",
        cookingTime: 42,
        calories: 520,
        protein: 28,
        carbs: 52,
        fat: 20,
        servings: 4,
        dietCount: 1,
        isPopular: false
    },
    {
        id: "shoes-1",
        ...generateFlipKeyAndDiets(28, 445, 35, true, 4),
        ingredientCount: 12,
        ingredients: generateIngredients("shoes-1", 12),
        equipmentCount: 6,
        equipment: generateEquipment("shoes-1", 6),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "High-performance running shoes with advanced cushioning",
        cookingTime: 28,
        calories: 445,
        protein: 35,
        carbs: 38,
        fat: 16,
        servings: 1,
        dietCount: 4,
        isPopular: true
    },
    {
        id: "goggles-2",
        ...generateFlipKeyAndDiets(55, 575, 25, false, 0),
        ingredientCount: 5,
        ingredients: generateIngredients("goggles-2", 5),
        equipmentCount: 3,
        equipment: generateEquipment("goggles-2", 3),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Ultra-lightweight racing goggles for speed",
        cookingTime: 55,
        calories: 575,
        protein: 25,
        carbs: 65,
        fat: 22,
        servings: 3,
        dietCount: 0,
        isPopular: false
    },
    {
        id: "shirt-2",
        ...generateFlipKeyAndDiets(33, 465, 38, false, 2),
        ingredientCount: 9,
        ingredients: generateIngredients("shirt-2", 9),
        equipmentCount: 4,
        equipment: generateEquipment("shirt-2", 4),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Casual denim shirt for weekend wear",
        cookingTime: 33,
        calories: 465,
        protein: 38,
        carbs: 42,
        fat: 15,
        servings: 2,
        dietCount: 2,
        isPopular: false
    },
    {
        id: "shoes-2",
        ...generateFlipKeyAndDiets(47, 510, 22, true, 5),
        ingredientCount: 15,
        ingredients: generateIngredients("shoes-2", 15),
        equipmentCount: 7,
        equipment: generateEquipment("shoes-2", 7),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Professional basketball sneakers with ankle support",
        cookingTime: 47,
        calories: 510,
        protein: 22,
        carbs: 58,
        fat: 19,
        servings: 4,
        dietCount: 5,
        isPopular: true
    },
    {
        id: "shirt-3",
        ...generateFlipKeyAndDiets(25, 420, 42, false, 2),
        ingredientCount: 7,
        ingredients: generateIngredients("shirt-3", 7),
        equipmentCount: 3,
        equipment: generateEquipment("shirt-3", 3),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Elegant formal dress shirt for business",
        cookingTime: 25,
        calories: 420,
        protein: 42,
        carbs: 32,
        fat: 12,
        servings: 1,
        dietCount: 2,
        isPopular: false
    },
    {
        id: "shoes-3",
        ...generateFlipKeyAndDiets(58, 590, 18, false, 3),
        ingredientCount: 11,
        ingredients: generateIngredients("shoes-3", 11),
        equipmentCount: 5,
        equipment: generateEquipment("shoes-3", 5),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Rugged trail running shoes for outdoor adventures",
        cookingTime: 58,
        calories: 590,
        protein: 18,
        carbs: 72,
        fat: 24,
        servings: 3,
        dietCount: 3,
        isPopular: false
    },
    {
        id: "goggles-3",
        ...generateFlipKeyAndDiets(39, 495, 31, true, 1),
        ingredientCount: 10,
        ingredients: generateIngredients("goggles-3", 10),
        equipmentCount: 4,
        equipment: generateEquipment("goggles-3", 4),
        title: "One-Pot Pork Cannellini Kale Soup",
        subtitle: "with Carrot & Lemon",
        description: "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
        image: "/images/recipes/One-Pot Pork Cannellini Kale Soup.webp",
        alt: "Competition-grade swimming goggles",
        cookingTime: 39,
        calories: 495,
        protein: 31,
        carbs: 48,
        fat: 17,
        servings: 2,
        dietCount: 1,
        isPopular: true
    }
];

// Custom FlipReveal component that can disable initial animation
type FlipRevealWithAnimationProps = {
    keys: string[];
    showClass?: string;
    hideClass?: string;
    enableAnimation?: boolean;
} & ComponentProps<"div">;

const FlipRevealWithAnimation = ({ keys, hideClass = "", showClass = "", enableAnimation = true, ...props }: FlipRevealWithAnimationProps) => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);

    const isShow = (key: string | null) => {
        if (!key) return false;
        if (keys.includes("all")) return true;

        // Split the comma-separated flipKey back into an array
        const flipKeyArray = key.split(',');

        // Check if ALL selected filter keys are present in the flipKey array
        return keys.every(filterKey => flipKeyArray.includes(filterKey));
    };

    useGSAP(
        () => {
            if (!wrapperRef.current) return;

            const items = gsap.utils.toArray<HTMLDivElement>(["[data-flip]"]);

            if (enableAnimation) {
                const state = Flip.getState(items);

                items.forEach((item) => {
                    const key = item.getAttribute("data-flip");
                    if (isShow(key)) {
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
                    if (isShow(key)) {
                        item.classList.add(showClass);
                        item.classList.remove(hideClass);
                    } else {
                        item.classList.remove(showClass);
                        item.classList.add(hideClass);
                    }
                });
            }
        },
        { scope: wrapperRef, dependencies: [keys, enableAnimation] },
    );

    return <div {...props} ref={wrapperRef} />;
};

export const FlipRevealDemo = () => {
    const [selectedKeys, setSelectedKeys] = useState<string[]>(["all"]);
    const [hasInteracted, setHasInteracted] = useState<boolean>(false);

    return (
        <div className="flex min-h-120 flex-col items-center gap-8">
            <ToggleGroup
                type="multiple"
                className="bg-background rounded-md border p-1"
                value={selectedKeys}
                onValueChange={(keys) => {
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
                }}>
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
            </ToggleGroup>
            <FlipRevealWithAnimation className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8" keys={selectedKeys} showClass="flex" hideClass="hidden" enableAnimation={hasInteracted}>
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
                                <div className="relative h-full w-full group">
                                    <MorphingDialogImage
                                        src={product.image}
                                        alt={product.alt}
                                        className="h-full w-full rounded-t-3xl"
                                    />
                                    {/* Nutrition overlay on hover */}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-t-3xl z-30">
                                        <div className="w-72 h-72">
                                            <NutritionPieChart
                                                nutrition={{
                                                    calories: product.calories,
                                                    protein: product.protein,
                                                    carbs: product.carbs,
                                                    fat: product.fat
                                                }}
                                                showTitle={false}
                                                compact={true}
                                                className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm border-0 shadow-lg"
                                            />
                                        </div>
                                    </div>
                                    <div className="absolute top-4 left-4 z-20">
                                        <AvatarGroupWithTooltips selectedDiets={product.dietIds} />
                                    </div>
                                    {product.isPopular && (
                                        <div className="absolute top-4 right-4 z-20">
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
                                            <div className="mt-4 flex gap-6 overflow-visible">
                                                <div className="flex-1">
                                                    <UserAvatars
                                                        users={product.ingredients}
                                                        size={60}
                                                        maxVisible={4}
                                                        className="justify-start"
                                                        tooltipPlacement="top"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <UserAvatars
                                                        users={product.equipment}
                                                        size={60}
                                                        maxVisible={4}
                                                        className="justify-start"
                                                        tooltipPlacement="top"
                                                    />
                                                </div>
                                            </div>
                                            <div className="mt-6 flex justify-center">
                                                <Link href={`/recipes/${product.id}`}>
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
                        </MorphingDialog>
                    </FlipRevealItem>
                ))}
            </FlipRevealWithAnimation>
        </div>
    );
};

export default FlipRevealDemo;
