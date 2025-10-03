import { useState, useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { Clock, Flame, Utensils, Star, BadgeCheck, Bookmark } from 'lucide-react';
import { AvatarGroupWithTooltips } from '@/components/ui/avatar-group-with-tooltip';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { FlipButton } from '@/components/ui/flip-button';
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
} from '@/components/ui/morphing-dialog';
import NutritionPieChart from '@/components/nutrition-pie-chart';

interface RecipeV2CardProps {
  recipe: App.Data.RecipeV2.RecipeV2Data;
  isSaved?: boolean;
  onToggleSave?: (recipeUuid: string, event: React.MouseEvent) => void;
}

export const RecipeV2Card = ({ recipe, isSaved = false, onToggleSave }: RecipeV2CardProps) => {
  const [isHovering, setIsHovering] = useState(false);

  // Generate diet IDs based on recipe properties - memoized to prevent re-creation
  const dietIds = useMemo(() => {
    const diets = [];
    if (recipe.attributes.diet?.label) {
      diets.push(recipe.attributes.diet.label.toLowerCase());
    }
    return diets;
  }, [recipe.attributes?.diet]);

  // Generate flip key for filtering - memoized to prevent re-creation
  const flipKey = useMemo(() => {
    const flipKeyArray = ['recipev2'];
    
    if (recipe.attributes.diet?.label) {
      flipKeyArray.push(recipe.attributes.diet.label.toLowerCase());
    }
    
    if (recipe.cook_time < 30) {
      flipKeyArray.push('under-30-min');
    }
    
    if (recipe.calories && recipe.calories < 500) {
      flipKeyArray.push('under-500-cal');
    }
    
    if (recipe.protein && recipe.protein > 30) {
      flipKeyArray.push('high-protein');
    }
    
    if (recipe.attributes?.spice >= 4) {
      flipKeyArray.push('very-spicy');
    } else if (recipe.attributes?.spice >= 2) {
      flipKeyArray.push('spicy');
    }

    if (recipe.is_draft) {
      flipKeyArray.push('draft');
    }
    
    return flipKeyArray.join(',');
  }, [recipe.attributes?.diet, recipe.cook_time, recipe.calories, recipe.protein, recipe.attributes?.spice, recipe.is_draft]);

  const handleToggleSave = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (onToggleSave) {
      onToggleSave(recipe.uuid, event);
    }
  };

  return (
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
          {recipe.image_url ? (
            <MorphingDialogImage
              src={recipe.image_url}
              alt={recipe.title}
              className="h-80 w-full object-cover object-center"
            />
          ) : (
            <div className="h-80 w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <div className="text-center">
                <Utensils size={48} className="text-zinc-400 dark:text-zinc-500 mx-auto mb-2" />
                <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">No image available</p>
              </div>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <AvatarGroupWithTooltips selectedDiets={dietIds} />
          </div>
          { recipe.is_draft && (
            <div className="absolute top-3 right-3">
                <div className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Draft
                </div>
            </div>
          )}
        </div>
        <div className="flex flex-grow flex-col p-6 relative">
          <div className="flex flex-row items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <TooltipProvider delayDuration={300}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={handleToggleSave}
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
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex-1 min-w-0">
              <MorphingDialogTitle className="text-zinc-950 dark:text-zinc-50 text-base font-semibold truncate">
                {recipe.title}
              </MorphingDialogTitle>
              {recipe.subtitle && (
                <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400 text-sm truncate">
                  {recipe.subtitle}
                </MorphingDialogSubtitle>
              )}
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1.5">
                  <Clock size={16} className="text-zinc-500" />
                  <span className="text-sm text-zinc-500 font-bold">{recipe.cook_time} min</span>
                </div>
                {recipe.calories && (
                  <div className="flex items-center gap-1.5">
                    <Flame size={16} className="text-orange-500" />
                    <span className="text-sm text-zinc-500 font-bold">{recipe.calories} cal</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  <Utensils size={16} className="text-zinc-500" />
                  <span className="text-sm text-zinc-500 font-bold">{recipe.servings} serving{recipe.servings !== 1 ? 's' : ''}</span>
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
          <div className="relative h-80 w-full group">
            {recipe.image_url ? (
              <MorphingDialogImage
                src={recipe.image_url}
                alt={recipe.title}
                className="h-full w-full object-cover object-center rounded-t-3xl"
              />
            ) : (
              <div className="h-full w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center rounded-t-3xl">
                <div className="text-center">
                  <Utensils size={64} className="text-zinc-400 dark:text-zinc-500 mx-auto mb-3" />
                  <p className="text-zinc-500 dark:text-zinc-400 text-base font-medium">No image available</p>
                </div>
              </div>
            )}
            {/* Nutrition overlay on hover */}
            {recipe.image_url && recipe.calories && recipe.protein && recipe.carbs && recipe.fat && (
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-t-3xl z-30">
                <div className="w-72 h-72">
                  <NutritionPieChart
                    nutrition={{
                      calories: recipe.calories,
                      protein: recipe.protein,
                      carbs: recipe.carbs,
                      fat: recipe.fat
                    }}
                    showTitle={false}
                    compact={true}
                    className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm border-0 shadow-lg"
                  />
                </div>
              </div>
            )}
            <div className="absolute top-4 left-4 z-20">
              <AvatarGroupWithTooltips selectedDiets={dietIds} />
            </div>
            { recipe.is_draft && (
            <div className="absolute top-4 right-4 z-20">
              <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Draft
                </div>
              </div>
            )}
          </div>
          <div className="p-6 relative">
            <div className="flex flex-row items-center justify-between mb-3">
              <div className="flex items-center gap-10">
                <TooltipProvider delayDuration={300}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={handleToggleSave}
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
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </MorphingDialogClose>
              </div>
            </div>
            <MorphingDialogTitle className="text-2xl text-zinc-950 dark:text-zinc-50">
              {recipe.title}
            </MorphingDialogTitle>
            {recipe.subtitle && (
              <MorphingDialogSubtitle className="text-zinc-700 dark:text-zinc-400">
                {recipe.subtitle}
              </MorphingDialogSubtitle>
            )}
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-zinc-500" />
                <span className="text-base text-zinc-500 font-bold">{recipe.cook_time} min</span>
              </div>
              {recipe.calories && (
                <div className="flex items-center gap-2">
                  <Flame size={18} className="text-orange-500" />
                  <span className="text-base text-zinc-500 font-bold">{recipe.calories} cal</span>
                </div>
              )}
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
              {recipe.description && (
                <p className="mt-2 text-zinc-500 dark:text-zinc-500">
                  {recipe.description}
                </p>
              )}
              <div className="mt-4 flex gap-6 overflow-visible">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Ingredients</h4>
                  <div className="flex flex-wrap gap-2">
                    {recipe.ingredients.slice(0, 4).map((ingredient, idx) => (
                      <div key={idx} className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-xs text-zinc-600 dark:text-zinc-400">
                        {ingredient.name}
                      </div>
                    ))}
                    {recipe.ingredients.length > 4 && (
                      <div className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-xs text-zinc-600 dark:text-zinc-400">
                        +{recipe.ingredients.length - 4} more
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Equipment</h4>
                  <div className="flex flex-wrap gap-2">
                    {recipe.equipment.slice(0, 4).map((equipment, idx) => (
                      <div key={idx} className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-xs text-zinc-600 dark:text-zinc-400">
                        {equipment.name}
                      </div>
                    ))}
                    {recipe.equipment.length > 4 && (
                      <div className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-xs text-zinc-600 dark:text-zinc-400">
                        +{recipe.equipment.length - 4} more
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-center">
                <Link href={route('cookbook.recipe', { recipe: recipe.uuid })}>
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
  );
};
