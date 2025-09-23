"use client";

import * as React from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils"

const DIET_TAGS = [
  { id: "vegan", name: "Vegan", color: "bg-green-500" },
  { id: "vegetarian", name: "Vegetarian", color: "bg-green-600" },
  { id: "keto", name: "Keto", color: "bg-purple-500" },
  { id: "dairy-free", name: "Dairy-Free", color: "bg-blue-500" },
  { id: "gluten-free", name: "Gluten-Free", color: "bg-orange-500" },
];

interface DietTagsProps {
  count?: number; // 0-5, if not provided will be random
  selectedDiets?: string[]; // Specific diet IDs to display
}

export function AvatarGroupWithTooltips({ count, selectedDiets: propSelectedDiets }: DietTagsProps) {
  const [selectedDiets, setSelectedDiets] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (propSelectedDiets) {
      setSelectedDiets(propSelectedDiets);
    } else {
      const numDiets = count !== undefined ? count : Math.floor(Math.random() * 6); // 0-5
      const shuffled = [...DIET_TAGS].sort(() => 0.5 - Math.random());
      setSelectedDiets(shuffled.slice(0, numDiets).map(diet => diet.id));
    }
  }, [count, propSelectedDiets]);

  const displayDiets = DIET_TAGS.filter(diet => selectedDiets.includes(diet.id));

  if (displayDiets.length === 0) return null;

  return (
    <TooltipProvider delayDuration={300}>
      <div className="bg-background/90 backdrop-blur-sm flex items-center justify-center rounded-full border border-white/20 p-1 shadow-lg">
        <div className="flex items-center relative">
          {displayDiets.map((diet, index) => (
            <Tooltip key={diet.id}>
              <TooltipTrigger asChild>
                <div
                  className={cn("relative hover:z-10 transition-all duration-300 hover:scale-105 hover:-translate-y-1", index > 0 && "-ml-1")}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full border-2 border-white shadow-md flex items-center justify-center",
                    diet.color
                  )}>
                    <span className="text-white text-sm font-bold">
                      {diet.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-black text-white font-medium [&>svg]:fill-black">
                {diet.name}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}
