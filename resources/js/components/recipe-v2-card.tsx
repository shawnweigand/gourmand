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
    <Link
      href={route('cookbook.recipe', { recipe: recipe.uuid })}
      className="flex w-full flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 rounded-2xl hover:shadow-lg transition-shadow duration-200"
    >
        <div className="relative">
          {recipe.image_url ? (
            <img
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
              <h3 className="text-zinc-950 dark:text-zinc-50 text-base font-semibold truncate">
                {recipe.title}
              </h3>
              {recipe.subtitle && (
                <p className="text-zinc-700 dark:text-zinc-400 text-sm truncate">
                  {recipe.subtitle}
                </p>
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
      </Link>
  );
};
