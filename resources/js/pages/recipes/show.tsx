import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { AvatarGroupWithTooltips } from '@/components/ui/avatar-group-with-tooltip';
import { UserAvatars } from '@/components/ui/user-avatars';
import { SourceBadge } from '@/components/ui/source-badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { FlipButton } from '@/components/ui/flip-button';
import { Button8 } from '@/components/ui/button-8';
import { Clock, Flame, Utensils, Star, ArrowLeft, ChefHat, List, Timer } from 'lucide-react';
import { type BreadcrumbItem } from '@/types';

interface SubStep {
    order: number;
    step: string;
}

interface Instruction {
    order: number;
    step: string;
    subSteps: SubStep[];
}

interface Recipe {
    id: string;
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
    ingredients: Array<{ id: number; name: string; image: string }>;
    equipment: Array<{ id: number; name: string; image: string }>;
    instructions: Instruction[];
}

interface RecipeShowProps {
    recipe: Recipe;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Recipe',
        href: '#',
    },
];

export default function RecipeShow({ recipe }: RecipeShowProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${recipe.title} - Recipe`} />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                {/* Back Button */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/dashboard"
                        className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                    >
                        <ArrowLeft size={20} />
                        <span className="text-sm font-medium">Back to Dashboard</span>
                    </Link>
                </div>

                {/* Recipe Header */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Recipe Image */}
                    <div className="relative">
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                            <img
                                src={recipe.image}
                                alt={recipe.alt}
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="absolute top-4 left-4">
                            <AvatarGroupWithTooltips selectedDiets={recipe.dietIds} />
                        </div>
                        {recipe.isPopular && (
                            <div className="absolute top-4 right-4">
                                <TooltipProvider delayDuration={300}>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="bg-yellow-400 rounded-full p-2 shadow-lg">
                                                <Star size={18} className="text-white fill-white" />
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent side="bottom" className="bg-black text-white font-medium [&>svg]:fill-black">
                                            Popular Recipe
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                        )}
                    </div>

                    {/* Recipe Info */}
                    <div className="flex flex-col gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-3">
                                <SourceBadge
                                    displayText="HelloFresh"
                                    url="https://www.hellofresh.com/recipes/one-pot-pork-cannellini-kale-soup-63694f59bcf4f3708101fc13"
                                />
                            </div>
                            <h1 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50 mb-2">
                                {recipe.title}
                            </h1>
                            <p className="text-xl text-zinc-700 dark:text-zinc-400 mb-4">
                                {recipe.subtitle}
                            </p>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                {recipe.description}
                            </p>

                            {/* Allergens */}
                            {recipe.allergens.length > 0 && (
                                <div className="mt-4">
                                    <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                                        Allergens
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {recipe.allergens.map((allergen, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400 border border-red-200 dark:border-red-800"
                                            >
                                                {allergen}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Recipe Stats */}
                        <div className="grid grid-cols-3 gap-4 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <Clock size={18} className="text-zinc-500" />
                                </div>
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {recipe.cookingTime}
                                </div>
                                <div className="text-sm text-zinc-500">minutes</div>
                            </div>
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <Flame size={18} className="text-orange-500" />
                                </div>
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {recipe.calories}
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
                            />
                            <Button8
                                text="Cook with Sous Chef"
                                className="my-0 scale-125"
                                onClick={() => {
                                    // TODO: Implement Sous Chef functionality
                                    console.log('Sous Chef clicked');
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Ingredients and Equipment */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Ingredients */}
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
                        <div className="flex items-center gap-3 mb-4">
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
                        <UserAvatars
                            users={recipe.ingredients}
                            size={80}
                            maxVisible={8}
                            className="justify-start"
                            tooltipPlacement="top"
                        />
                    </div>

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
                        <UserAvatars
                            users={recipe.equipment}
                            size={80}
                            maxVisible={8}
                            className="justify-start"
                            tooltipPlacement="top"
                        />
                    </div>
                </div>

                {/* Instructions */}
                <div className="space-y-6">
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
                        <div className="ml-4">
                            <Button8
                                text="Cook with Sous Chef"
                                className="my-0 scale-110"
                                onClick={() => {
                                    // TODO: Implement Sous Chef functionality
                                    console.log('Sous Chef clicked');
                                }}
                            />
                        </div>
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
                            <div key={instruction.order} className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-lg transition-shadow">
                                {/* Step Image Placeholder */}
                                <div className="aspect-video bg-zinc-100 dark:bg-zinc-800 rounded-lg mb-4 flex items-center justify-center">
                                    <div className="text-center">
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Step Image</p>
                                    </div>
                                </div>

                                {/* Step Title with Number */}
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                                            {instruction.order}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                        {instruction.step}
                                    </h3>
                                </div>

                                {/* Sub-steps */}
                                {instruction.subSteps.length > 0 && (
                                    <div className="space-y-2">
                                        {instruction.subSteps.map((subStep) => (
                                            <div key={subStep.order} className="flex gap-3">
                                                <div className="flex-shrink-0 w-6 h-6 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                                                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                                        {subStep.order}
                                                    </span>
                                                </div>
                                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                                                    {subStep.step}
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
