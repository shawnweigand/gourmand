import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { AvatarGroupWithTooltips } from '@/components/ui/avatar-group-with-tooltip';
import { UserAvatars } from '@/components/ui/user-avatars';
import { SourceBadge } from '@/components/ui/source-badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { FlipButton } from '@/components/ui/flip-button';
import { Button8 } from '@/components/ui/button-8';
import { WarpDialog, WarpDialogContent, WarpDialogTrigger } from '@/components/ui/warp-dialog';
import { Button } from '@/components/ui/button';
import { CountAnimation } from '@/components/ui/count-animation';
import NutritionPieChart from '@/components/nutrition-pie-chart';
import { Clock, Flame, Utensils, Star, ArrowLeft, ChefHat, List, Timer, Sparkles, Plus, Play, BadgeCheck, Bookmark } from 'lucide-react';
import { type BreadcrumbItem } from '@/types';

interface RecipeShowProps {
    recipe: App.Data.RecipeData;
    userCredits: number;
    userSavedRecipeSlugs: string[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Menu',
        href: '/menu',
    },
    {
        title: 'Recipe',
        href: '#',
    },
];

export default function RecipeShow({ recipe, userCredits, userSavedRecipeSlugs }: RecipeShowProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${recipe.title} - Recipe`} />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                {/* Back Button */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/menu"
                        className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                    >
                        <ArrowLeft size={20} />
                        <span className="text-sm font-medium">Back to Menu</span>
                    </Link>
                </div>

                {/* Recipe Header */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Recipe Image */}
                    <div className="relative">
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                            <img
                                src={recipe.image}
                                alt={recipe.title}
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="absolute top-4 left-4">
                            <AvatarGroupWithTooltips selectedDiets={recipe.diets} />
                        </div>
                        {userSavedRecipeSlugs.includes(recipe.slug) && (
                            <div className="absolute top-4 right-4">
                                <TooltipProvider delayDuration={300}>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="bg-red-500 rounded-full p-2 shadow-lg">
                                                <Bookmark size={18} className="text-white fill-white" />
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent side="bottom" className="bg-black text-white font-medium [&>svg]:fill-black">
                                            Saved
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                        )}
                    </div>

                    {/* Recipe Info */}
                    <div className="flex flex-col gap-6">
                        <div>
                            {/* {recipe.source_type && recipe.source_url && (
                                <div className="flex items-center gap-3 mb-3">
                                    <SourceBadge
                                        displayText={recipe.source_type}
                                        url={recipe.source_url}
                                    />
                                </div>
                            )} */}
                            <h1 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50 mb-2">
                                {recipe.title}
                            </h1>
                            <p className="text-xl text-zinc-700 dark:text-zinc-400 mb-4">
                                {recipe.subtitle}
                            </p>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                {recipe.description}
                            </p>


                            {/* Recipe Categories */}
                            <div className="mt-4">
                                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 justify-items-center">
                                    {/* Manually add "None" diet for this recipe */}
                                    <div className="text-center p-1 flex flex-col items-center gap-0.5">
                                        <div className="text-2xl">🍽️</div>
                                        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Diet</div>
                                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">None</div>
                                    </div>

                                    {/* Diets */}
                                    {recipe.diets && recipe.diets.length > 0 && recipe.diets.map((diet, index) => {
                                        const dietMap: { [key: string]: { emoji: string; name: string } } = {
                                            'vegetarian': { emoji: '🌱', name: 'Vegetarian' },
                                            'vegan': { emoji: '🌍', name: 'Vegan' },
                                            'pescatarian': { emoji: '🐟', name: 'Pescatarian' },
                                            'keto': { emoji: '🥓', name: 'Keto' },
                                            'gluten-free': { emoji: '🌾', name: 'Gluten-free' },
                                            'dairy-free': { emoji: '🥛', name: 'Dairy-free' },
                                            'none': { emoji: '🍽️', name: 'None' }
                                        };

                                        const dietLower = diet.toLowerCase();
                                        const dietData = dietMap[dietLower] || { emoji: '🍽️', name: diet };

                                        return (
                                            <div key={`diet-${index}`} className="text-center p-1 flex flex-col items-center gap-0.5">
                                                <div className="text-2xl">{dietData.emoji}</div>
                                                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Diet</div>
                                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{dietData.name}</div>
                                            </div>
                                        );
                                    })}

                                    {/* Cuisine */}
                                    {(() => {
                                        // Infer cuisine from recipe title and description
                                        const text = `${recipe.title} ${recipe.subtitle} ${recipe.description}`.toLowerCase();

                                        const cuisineMap: { [key: string]: { emoji: string; name: string } } = {
                                            'italian': { emoji: '🇮🇹', name: 'Italian' },
                                            'chinese': { emoji: '🇨🇳', name: 'Chinese' },
                                            'mexican': { emoji: '🇲🇽', name: 'Mexican' },
                                            'indian': { emoji: '🇮🇳', name: 'Indian' },
                                            'japanese': { emoji: '🇯🇵', name: 'Japanese' },
                                            'french': { emoji: '🇫🇷', name: 'French' },
                                            'thai': { emoji: '🇹🇭', name: 'Thai' },
                                            'greek': { emoji: '🇬🇷', name: 'Greek' },
                                            'american': { emoji: '🇺🇸', name: 'American' },
                                            'spanish': { emoji: '🇪🇸', name: 'Spanish' },
                                            'korean': { emoji: '🇰🇷', name: 'Korean' }
                                        };

                                        // Check for cuisine keywords
                                        const foundCuisine = Object.keys(cuisineMap).find(cuisine =>
                                            text.includes(cuisine) ||
                                            text.includes(cuisine + ' style') ||
                                            text.includes(cuisine + ' inspired')
                                        );

                                        if (foundCuisine) {
                                            const cuisineData = cuisineMap[foundCuisine];
                                            return (
                                                <div key="cuisine" className="text-center p-1 flex flex-col items-center gap-0.5">
                                                    <div className="text-2xl">{cuisineData.emoji}</div>
                                                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Cuisine</div>
                                                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{cuisineData.name}</div>
                                                </div>
                                            );
                                        }
                                        return null;
                                    })()}

                                    {/* Allergens */}
                                    {recipe.allergens && recipe.allergens.length > 0 && recipe.allergens.map((allergen, index) => {
                                        const allergenMap: { [key: string]: { emoji: string; name: string } } = {
                                            'peanuts': { emoji: '🥜', name: 'Peanuts & Tree nuts' },
                                            'tree nuts': { emoji: '🥜', name: 'Peanuts & Tree nuts' },
                                            'tree-nuts': { emoji: '🥜', name: 'Peanuts & Tree nuts' },
                                            'nuts': { emoji: '🥜', name: 'Peanuts & Tree nuts' },
                                            'milk': { emoji: '🥛', name: 'Dairy' },
                                            'dairy': { emoji: '🥛', name: 'Dairy' },
                                            'eggs': { emoji: '🥚', name: 'Eggs' },
                                            'egg': { emoji: '🥚', name: 'Eggs' },
                                            'fish': { emoji: '🐟', name: 'Fish' },
                                            'shellfish': { emoji: '🍤', name: 'Shellfish' },
                                            'wheat': { emoji: '🌾', name: 'Wheat' },
                                            'gluten': { emoji: '🌾', name: 'Wheat' },
                                            'soy': { emoji: '🌱', name: 'Soy' },
                                            'sesame': { emoji: '🌰', name: 'Sesame' }
                                        };

                                        const allergenLower = allergen.toLowerCase();
                                        const allergenData = allergenMap[allergenLower] || { emoji: '⚠️', name: allergen };

                                        return (
                                            <div key={`allergen-${index}`} className="text-center p-1 flex flex-col items-center gap-0.5">
                                                <div className="text-2xl">{allergenData.emoji}</div>
                                                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Allergy</div>
                                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{allergenData.name}</div>
                                            </div>
                                        );
                                    })}

                                    {/* Spice Level */}
                                    {recipe.spice !== undefined && (
                                        <div className="text-center p-1 flex flex-col items-center gap-0.5">
                                            <div className="text-2xl">
                                                {recipe.spice === 0 ? '😌' :
                                                 recipe.spice === 1 ? '😊' :
                                                 recipe.spice === 2 ? '🌶️' :
                                                 recipe.spice === 3 ? '🥵' : '🔥'}
                                            </div>
                                            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Spice</div>
                                            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                                {recipe.spice === 0 ? 'None' :
                                                 recipe.spice === 1 ? 'Mild' :
                                                 recipe.spice === 2 ? 'Medium' :
                                                 recipe.spice === 3 ? 'Spicy' : 'Hot'}
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </div>
                        </div>

                        {/* Recipe Stats */}
                        <div className="grid grid-cols-3 gap-4 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <Clock size={18} className="text-zinc-500" />
                                </div>
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {recipe.ready_in_minutes}
                                </div>
                                <div className="text-sm text-zinc-500">minutes</div>
                            </div>
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <Flame size={18} className="text-orange-500" />
                                </div>
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {recipe.nutrition.calories}
                                </div>
                                <div className="text-sm text-zinc-500">calories</div>
                            </div>
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <Utensils size={18} className="text-zinc-500" />
                                </div>
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {recipe.servings}
                                </div>
                                <div className="text-sm text-zinc-500">serving{recipe.servings !== 1 ? 's' : ''}</div>
                            </div>
                        </div>

                        {/* Start Cooking Buttons */}
                        <div className="flex flex-col items-center gap-4">
                            <FlipButton
                                frontText="Let's Cook!"
                                backText="Grab your apron"
                                className="h-14 px-12 text-lg font-semibold"
                                onClick={() => {
                                    document.getElementById('cooking-instructions')?.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start'
                                    });
                                }}
                            />
                            {recipe.ai_enabled && (
                                <WarpDialog>
                                    {/* <WarpDialogTrigger asChild>
                                        <Button8
                                            text="Cook with Sous Chef"
                                            className="my-0 scale-125"
                                        />
                                    </WarpDialogTrigger> */}
                                <WarpDialogContent>
                                    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-10 shadow-2xl border border-zinc-200 dark:border-zinc-700 max-w-lg mx-4">
                                        <div className="text-center">
                                            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                                <Sparkles className="w-10 h-10 text-white" />
                                            </div>
                                            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                                                Welcome to <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Sous Chef</span>
                                            </h2>
                                            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                                                Your AI cooking assistant is ready to help you create this delicious recipe! Get step-by-step guidance, cooking tips, and personalized video tutorials.
                                            </p>
                                            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                                            <span className="text-white text-sm font-bold">💎</span>
                                                        </div>
                                                        <span className="text-base font-medium text-blue-900 dark:text-blue-100">
                                                            You have <CountAnimation number={userCredits} className="inline-block font-bold text-blue-600 dark:text-blue-400 text-xl" /> credits remaining
                                                        </span>
                                                    </div>
                                                    <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                                                        This will use 1 credit
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 justify-center">
                                                <Button
                                                    variant="default"
                                                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg"
                                                    onClick={() => {
                                                        router.visit(`/recipes/${recipe.slug}/instructions/${recipe.instructions[0].uuid}`);
                                                    }}
                                                >
                                                    Start Cooking
                                                </Button>
                                                <Button
                                                    className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 text-lg"
                                                    onClick={() => {
                                                        // TODO: Implement get more credits functionality
                                                        console.log('Get more credits clicked');
                                                    }}
                                                >
                                                    <Plus size={16} className="ml-2" />
                                                    Add Credits
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </WarpDialogContent>
                                </WarpDialog>
                            )}
                        </div>
                    </div>
                </div>

                {/* Nutrition, Ingredients and Equipment */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Ingredients */}
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                                    <List size={20} className="text-green-600 dark:text-green-400" />
                                </div>
                                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                                    Ingredients
                                </h2>
                                <span className="text-sm text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-full">
                                    {recipe.ingredients.length} items
                                </span>
                            </div>
                            <button
                                className="w-48 h-12 rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md border-0 hover:border hover:border-zinc-300 dark:hover:border-zinc-600 hover:scale-100 transform-none"
                                onClick={() => {
                                    // TODO: Implement Instacart checkout functionality
                                    console.log('Instacart checkout clicked');
                                }}
                            >
                                <img
                                    src="/instacart-dark.webp"
                                    alt="Checkout to Instacart"
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {recipe.ingredients.map((ingredient, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                                        <img
                                            src={ingredient.image}
                                            alt={ingredient.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                                            {ingredient.name}
                                        </div>
                                        <div className="text-xs text-zinc-500 dark:text-zinc-400">
                                            {ingredient.quantity} {ingredient.unit}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Nutrition Chart */}
                    <NutritionPieChart
                        nutrition={recipe.nutrition}
                        className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700"
                    />

                    {/* Equipment */}
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                                <ChefHat size={20} className="text-blue-600 dark:text-blue-400" />
                            </div>
                            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                                Equipment
                            </h2>
                            <span className="text-sm text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-full">
                                {recipe.equipment.length} items
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {recipe.equipment.map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                                            {item.name}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Instructions */}
                <div id="cooking-instructions" className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                            <Timer size={20} className="text-purple-600 dark:text-purple-400" />
                        </div>
                        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                            Cooking Instructions
                        </h2>
                        <span className="text-sm text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-full">
                            {recipe.instructions.length} steps
                        </span>
                    </div>

                    <div className={`grid gap-6 ${
                        recipe.instructions.length === 1 ? 'grid-cols-1' :
                        recipe.instructions.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                        recipe.instructions.length === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
                        recipe.instructions.length === 4 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
                        recipe.instructions.length === 5 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
                        'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    }`}>
                        {recipe.instructions.map((instruction, index) => (
                            <div key={index} className="group relative bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-lg transition-all duration-300">
                                {/* Step Image with Hover Overlay */}
                                <div className="relative aspect-video overflow-hidden rounded-lg mb-4">
                                    <img
                                        src={instruction.image}
                                        alt={`Step ${index + 1}`}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    {/* Hover Overlay with AI Play Button */}
                                    {recipe.ai_enabled && (
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                                            <WarpDialog>
                                                <WarpDialogTrigger asChild>
                                                    <div className="flex flex-col items-center gap-3 cursor-pointer">
                                                    <div className="relative">
                                                        {/* AI Sparkles around the button */}
                                                        <div className="absolute -top-2 -left-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
                                                            <Sparkles size={12} className="text-white" />
                                                        </div>
                                                        <div className="absolute -top-1 -right-3 w-5 h-5 bg-pink-400 rounded-full flex items-center justify-center animate-pulse delay-100">
                                                            <Sparkles size={10} className="text-white" />
                                                        </div>
                                                        <div className="absolute -bottom-2 -left-1 w-4 h-4 bg-blue-400 rounded-full flex items-center justify-center animate-pulse delay-200">
                                                            <Sparkles size={8} className="text-white" />
                                                        </div>
                                                        <div className="absolute -bottom-1 -right-2 w-5 h-5 bg-green-400 rounded-full flex items-center justify-center animate-pulse delay-300">
                                                            <Sparkles size={10} className="text-white" />
                                                        </div>
                                                        <div className="absolute top-1 -left-4 w-4 h-4 bg-purple-400 rounded-full flex items-center justify-center animate-pulse delay-75">
                                                            <Sparkles size={8} className="text-white" />
                                                        </div>
                                                        <div className="absolute top-2 -right-4 w-3 h-3 bg-orange-400 rounded-full flex items-center justify-center animate-pulse delay-150">
                                                            <Sparkles size={6} className="text-white" />
                                                        </div>
                                                        <div className="absolute -bottom-3 left-2 w-3 h-3 bg-cyan-400 rounded-full flex items-center justify-center animate-pulse delay-250">
                                                            <Sparkles size={6} className="text-white" />
                                                        </div>
                                                        <div className="absolute -bottom-2 right-1 w-4 h-4 bg-indigo-400 rounded-full flex items-center justify-center animate-pulse delay-125">
                                                            <Sparkles size={8} className="text-white" />
                                                        </div>

                                                        <Button
                                                            className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 p-0 relative z-10"
                                                        >
                                                            <Play size={40} className="fill-white ml-1" />
                                                        </Button>
                                                    </div>
                                                    <span className="text-white text-sm font-medium">Cook with Sous Chef</span>
                                                </div>
                                            </WarpDialogTrigger>
                                            <WarpDialogContent>
                                                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-10 shadow-2xl border border-zinc-200 dark:border-zinc-700 max-w-lg mx-4">
                                                    <div className="text-center">
                                                        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                                            <Sparkles className="w-10 h-10 text-white" />
                                                        </div>
                                                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                                                            Welcome to <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Sous Chef</span>
                                                        </h2>
                                                        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                                                            Your AI cooking assistant is ready to help you with <strong>Step {index + 1}</strong>! Get step-by-step guidance, cooking tips, and personalized video tutorials.
                                                        </p>
                                                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                                                            <div className="flex items-center justify-between mb-3">
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                                                        <span className="text-white text-sm font-bold">💎</span>
                                                                    </div>
                                                                    <span className="text-base font-medium text-blue-900 dark:text-blue-100">
                                                                        You have <CountAnimation number={userCredits} className="inline-block font-bold text-blue-600 dark:text-blue-400 text-xl" /> credits remaining
                                                                    </span>
                                                                </div>
                                                                <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                                                                    This will use 1 credit
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-4 justify-center">
                                                            <Button
                                                                variant="default"
                                                                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg"
                                                                onClick={() => {
                                                                    router.visit(`/recipes/${recipe.slug}/instructions/${recipe.instructions[index].uuid}`);
                                                                }}
                                                            >
                                                                Start Step {index + 1}
                                                            </Button>
                                                            <Button
                                                                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 text-lg"
                                                                onClick={() => {
                                                                    // TODO: Implement get more credits functionality
                                                                    console.log('Get more credits clicked');
                                                                }}
                                                            >
                                                                <Plus size={16} className="ml-2" />
                                                                Add credits
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </WarpDialogContent>
                                            </WarpDialog>
                                        </div>
                                    )}
                                </div>

                                {/* Step Title with Number */}
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                                            {index + 1}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                        {instruction.title}
                                    </h3>
                                </div>

                                {/* Sub-steps */}
                                {instruction.substeps.length > 0 && (
                                    <div className="space-y-2 ml-1">
                                        {instruction.substeps.map((subStep, index) => (
                                            <div key={index} className="flex gap-3">
                                                <div className="flex-shrink-0 w-6 h-6 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                                                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                                        {index + 1}
                                                    </span>
                                                </div>
                                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                                                    {subStep.text}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
