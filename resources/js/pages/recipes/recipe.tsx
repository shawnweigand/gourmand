import { Head, Link, router, usePoll, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import SimpleLayout from '@/layouts/simple-layout';
import { Button } from '@/components/ui/button';
import NutritionPieChart from '@/components/nutrition-pie-chart';
import GenerateImageDialog from '@/components/generate-image-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Clock, Flame, Utensils, ArrowLeft, ChefHat, List, Timer, Sparkles, Plus, Play, ChartPie, Save, Edit, FileText, Upload, Loader2, Share2, Lock, Unlock } from 'lucide-react';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { useEffect, useState } from 'react';

interface RecipeDraftV2Props {
    recipe: App.Data.RecipeV2.RecipeV2Data;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Cookbook',
        href: '/cookbook',
    },
    {
        title: 'Recipe',
        href: '#',
    },
];

export default function RecipeDraftV2({ recipe }: RecipeDraftV2Props) {
    const { auth } = usePage<SharedData>().props;
    const isAuthenticated = !!auth.user;
    const isRecipeOwner = isAuthenticated && auth.user?.id === recipe.user_id;

    const [selectedIngredient, setSelectedIngredient] = useState<App.Data.RecipeV2.RecipeV2IngredientData | null>(null);
    const [selectedEquipment, setSelectedEquipment] = useState<App.Data.RecipeV2.RecipeV2EquipmentData | null>(null);
    const [isTogglingShareable, setIsTogglingShareable] = useState(false);

    const { start, stop } = usePoll(2000, {}, {
        autoStart: false,
    })

    // Check instruction images as well
    if (
        !recipe.image_url ||
        recipe.image_url === 'loading' ||
        recipe.instructions.some(instruction => !instruction.image_url || instruction.image_url === 'loading')
    ) {
        start()
    }

    useEffect(() => {
        if (
            recipe.image_url &&
            recipe.image_url !== 'loading'
            && recipe.instructions.every(instruction => instruction.image_url && instruction.image_url !== 'loading')
        ) {
            stop()
        }
    }, [recipe])

    const content = (
        <>
            {isAuthenticated && <Head title={`${recipe.title} - Recipe`} />}

            <div className="flex flex-1 flex-col gap-6 overflow-auto rounded-xl p-4">

                {/* Draft Status and Actions */}
                {/* <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {recipe.is_draft ? (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-full">
                                <FileText size={16} className="text-amber-600 dark:text-amber-400" />
                                <span className="text-sm font-medium text-amber-700 dark:text-amber-300">Draft</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-full">
                                <Sparkles size={16} className="text-green-600 dark:text-green-400" />
                                <span className="text-sm font-medium text-green-700 dark:text-green-300">Published</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        {recipe.is_draft ? (
                            <Button
                                variant="outline"
                                size="sm"
                                className="flex items-center gap-2"
                                onClick={() => {
                                    router.post(`/recipe-v2/${recipe.uuid}/toggle-draft`);
                                }}
                            >
                                <Save size={16} />
                                Publish
                            </Button>
                        ) : (
                            <Button
                                variant="outline"
                                size="sm"
                                className="flex items-center gap-2"
                                onClick={() => {
                                    router.post(`/recipe-v2/${recipe.uuid}/toggle-draft`);
                                }}
                            >
                                <Edit size={16} />
                                Edit as Draft
                            </Button>
                        )}
                    </div>
                </div> */}

                {/* Recipe Header */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Recipe Image */}
                    <div className="relative">
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                            {recipe.image_url === 'loading' ? (
                                <div className="h-full w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                    <div className="text-center">
                                        <Loader2 size={64} className="text-blue-500 dark:text-blue-400 mx-auto mb-4 animate-spin" />
                                        <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium mb-4">Generating image...</p>
                                    </div>
                                </div>
                            ) : recipe.image_url ? (
                                <img
                                    src={recipe.image_url}
                                    alt={recipe.title}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="h-full w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                    <div className="text-center">
                                        <Utensils size={64} className="text-zinc-400 dark:text-zinc-500 mx-auto mb-4" />
                                        <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium mb-4">No image available</p>
                                        {recipe.is_draft && (
                                            <div className="flex gap-3 justify-center">
                                                <GenerateImageDialog
                                                    trigger={
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="flex items-center gap-2"
                                                        >
                                                            <Sparkles size={16} />
                                                            Generate
                                                        </Button>
                                                    }
                                                    onGenerate={() => {
                                                        // TODO: Implement AI image generation
                                                        console.log('Generate AI image clicked');
                                                    }}
                                                    context="recipe"
                                                    recipeUuid={recipe.uuid}
                                                />
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="flex items-center gap-2"
                                                    onClick={() => {
                                                        // TODO: Implement image upload
                                                        console.log('Upload image clicked');
                                                    }}
                                                >
                                                    <Upload size={16} />
                                                    Upload
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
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
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                                    {recipe.title}
                                </h1>
                                {isRecipeOwner && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsTogglingShareable(true);
                                            router.post(route('recipe-v2.toggle-shareable', { recipe: recipe.uuid }), {}, {
                                                onFinish: () => setIsTogglingShareable(false),
                                            });
                                        }}
                                        disabled={isTogglingShareable}
                                        className={`group flex items-center gap-2 px-3 py-1.5 border rounded-full transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                                            isTogglingShareable
                                                ? 'bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'
                                                : recipe.shareable
                                                    ? 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700'
                                                    : 'bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:bg-green-100 dark:hover:bg-green-900/30 hover:border-green-200 dark:hover:border-green-800'
                                        }`}
                                    >
                                        {isTogglingShareable ? (
                                            <>
                                                <Loader2 size={16} className="animate-spin text-zinc-600 dark:text-zinc-400" />
                                                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Loading...</span>
                                            </>
                                        ) : recipe.shareable ? (
                                            <>
                                                <Unlock size={16} className="text-green-600 dark:text-green-400 group-hover:hidden" />
                                                <Lock size={16} className="text-zinc-600 dark:text-zinc-400 hidden group-hover:block" />
                                                <span className="text-sm font-medium text-green-700 dark:text-green-300 group-hover:text-zinc-700 dark:group-hover:text-zinc-300">
                                                    <span className="group-hover:hidden">Public</span>
                                                    <span className="hidden group-hover:inline">Make Private</span>
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <Lock size={16} className="text-zinc-600 dark:text-zinc-400 group-hover:hidden" />
                                                <Unlock size={16} className="text-green-600 dark:text-green-400 hidden group-hover:block" />
                                                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-green-700 dark:group-hover:text-green-300">
                                                    <span className="group-hover:hidden">Private</span>
                                                    <span className="hidden group-hover:inline">Make Public</span>
                                                </span>
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                            <p className="text-xl text-zinc-700 dark:text-zinc-400 mb-4">
                                {recipe.subtitle}
                            </p>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                {recipe.description}
                            </p>


                            {/* Recipe Categories */}
                            {recipe.attributes && (
                                recipe.attributes.diet ||
                                recipe.attributes.cuisine ||
                                recipe.attributes.type ||
                                recipe.attributes.allergy ||
                                recipe.attributes.spice_level
                            ) && (
                                <div className="mt-4">
                                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 justify-items-center">
                                        {/* Diet */}
                                        {recipe.attributes?.diet && Object.entries(recipe.attributes.diet).map(([key, value]) => (
                                            <div key={key} className="text-center p-1 flex flex-col items-center gap-0.5">
                                                <div className="text-2xl">{(value as any).emoji}</div>
                                                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Diet</div>
                                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{(value as any).label}</div>
                                            </div>
                                        ))}

                                        {/* Cuisine */}
                                        {recipe.attributes?.cuisine && Object.entries(recipe.attributes.cuisine).map(([key, value]) => (
                                            <div key={key} className="text-center p-1 flex flex-col items-center gap-0.5">
                                                <div className="text-2xl">{(value as any).emoji}</div>
                                                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Cuisine</div>
                                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{(value as any).label}</div>
                                            </div>
                                        ))}

                                        {/* Meal Type */}
                                        {recipe.attributes?.type && Object.entries(recipe.attributes.type).map(([key, value]) => (
                                            <div key={key} className="text-center p-1 flex flex-col items-center gap-0.5">
                                                <div className="text-2xl">{(value as any).emoji}</div>
                                                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Type</div>
                                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{(value as any).label}</div>
                                            </div>
                                        ))}

                                        {/* Allergies */}
                                        {recipe.attributes?.allergy && Object.entries(recipe.attributes.allergy).map(([key, value]) => (
                                            <div key={key} className="text-center p-1 flex flex-col items-center gap-0.5">
                                                <div className="text-2xl">{(value as any).emoji}</div>
                                                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Allergy</div>
                                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{(value as any).label}</div>
                                            </div>
                                        ))}

                                        {/* Spice Level */}
                                        {recipe.attributes?.spice_level && Object.entries(recipe.attributes.spice_level).map(([key, value]) => (
                                            <div key={key} className="text-center p-1 flex flex-col items-center gap-0.5">
                                                <div className="text-2xl">{(value as any).emoji}</div>
                                                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Spice</div>
                                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{(value as any).label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Recipe Stats */}
                        <div className="grid grid-cols-3 gap-4 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <Clock size={18} className="text-zinc-500" />
                                </div>
                                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                    {recipe.cook_time}
                                </div>
                                <div className="text-sm text-zinc-500">minutes</div>
                            </div>
                            {recipe.calories && (
                                <div className="text-center">
                                    <div className="flex items-center justify-center gap-2 mb-1">
                                        <Flame size={18} className="text-orange-500" />
                                    </div>
                                    <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                        {recipe.calories}
                                    </div>
                                    <div className="text-sm text-zinc-500">calories</div>
                                </div>
                            )}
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
                            {/* <button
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
                            </button> */}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {recipe.ingredients.map((ingredient: App.Data.RecipeV2.RecipeV2IngredientData, index: number) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg p-2 transition-colors"
                                    onClick={() => setSelectedIngredient(ingredient)}
                                >
                                    <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                        <span className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
                                            {ingredient.label ? ingredient.label : ingredient.name.charAt(0).toUpperCase()}
                                        </span>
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
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                                <ChartPie size={20} className="text-orange-600 dark:text-orange-400" />
                            </div>
                            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                                Nutrition
                            </h2>
                            <span className="text-sm text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-full">
                                {(recipe.protein === null ? 0 : 1) + (recipe.carbs === null ? 0 : 1) + (recipe.fat === null ? 0 : 1)} macros
                            </span>
                        </div>
                        {recipe.calories && recipe.protein && recipe.carbs && recipe.fat ? (
                            <NutritionPieChart
                                nutrition={{
                                    calories: recipe.calories,
                                    protein: recipe.protein,
                                    carbs: recipe.carbs,
                                    fat: recipe.fat
                                }}
                            />
                        ) : (
                            <div className="flex items-center justify-center h-48">
                                <div className="text-center">
                                    <ChartPie size={48} className="text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">Nutrition information not available</p>
                                </div>
                            </div>
                        )}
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
                        <div className="grid grid-cols-2 gap-4">
                            {recipe.equipment.map((item: App.Data.RecipeV2.RecipeV2EquipmentData, index: number) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg p-2 transition-colors"
                                    onClick={() => setSelectedEquipment(item)}
                                >
                                    <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                        <span className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
                                            {item.label ? item.label : item.name.charAt(0).toUpperCase()}
                                        </span>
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
                        {recipe.instructions.map((instruction: App.Data.RecipeV2.RecipeV2InstructionData, index: number) => (
                            <div key={index} className="group relative bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-lg transition-all duration-300">
                                {/* Step Image */}
                                <div className="relative aspect-video overflow-hidden rounded-lg mb-4">
                                    {instruction.image_url === 'loading' ? (
                                        <div className="h-full w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                            <div className="text-center">
                                                <Loader2 size={32} className="text-blue-500 dark:text-blue-400 mx-auto mb-3 animate-spin" />
                                                <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium mb-3">Generating image...</p>
                                            </div>
                                        </div>
                                    ) : instruction.image_url ? (
                                        <img
                                            src={instruction.image_url}
                                            alt={`Step ${index + 1}`}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="h-full w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                            <div className="text-center">
                                                <Utensils size={32} className="text-zinc-400 dark:text-zinc-500 mx-auto mb-3" />
                                                <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium mb-3">No image</p>
                                                {recipe.is_draft && (
                                                    <div className="flex gap-2 justify-center">
                                                        <GenerateImageDialog
                                                            trigger={
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    className="flex items-center gap-1 text-xs px-2 py-1 h-7"
                                                                >
                                                                    <Sparkles size={12} />
                                                                    Generate
                                                                </Button>
                                                            }
                                                            onGenerate={() => {
                                                                // TODO: Implement AI image generation for step
                                                            }}
                                                            context="step"
                                                            stepIndex={index}
                                                            recipeUuid={recipe.uuid}
                                                        />
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="flex items-center gap-1 text-xs px-2 py-1 h-7"
                                                            onClick={() => {
                                                                // TODO: Implement image upload for step
                                                                console.log('Upload image for step clicked');
                                                            }}
                                                        >
                                                            <Upload size={12} />
                                                            Upload
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Step Description */}
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                                            {index + 1}
                                        </span>
                                    </div>
                                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                        {instruction.description}
                                    </p>
                                </div>

                                {/* Sub-steps */}
                                {instruction.substeps.length > 0 && (
                                    <div className="space-y-2 ml-1">
                                        {instruction.substeps.map((subStep: App.Data.RecipeV2.RecipeV2SubStepData, subIndex: number) => (
                                            <div key={subIndex} className="flex gap-3">
                                                <div className="flex-shrink-0 w-6 h-6 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
                                                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                                        {subIndex + 1}
                                                    </span>
                                                </div>
                                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                                                    {subStep.description}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Ingredient Dialog */}
                <Dialog open={!!selectedIngredient} onOpenChange={() => setSelectedIngredient(null)}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                    <span className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
                                        {selectedIngredient?.label ? selectedIngredient.label : selectedIngredient?.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                    {selectedIngredient?.name}
                                </div>
                            </DialogTitle>
                        </DialogHeader>
                        <div className="mt-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700">
                            <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                {selectedIngredient?.quantity} {selectedIngredient?.unit}
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Equipment Dialog */}
                <Dialog open={!!selectedEquipment} onOpenChange={() => setSelectedEquipment(null)}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                    <span className="text-lg font-semibold text-zinc-600 dark:text-zinc-400">
                                        {selectedEquipment?.label ? selectedEquipment.label : selectedEquipment?.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                    {selectedEquipment?.name}
                                </div>
                            </DialogTitle>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
            </div>
        </>
    );

    if (isAuthenticated) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                {content}
            </AppLayout>
        );
    }

    return (
        <SimpleLayout>
            {content}
        </SimpleLayout>
    );
}
