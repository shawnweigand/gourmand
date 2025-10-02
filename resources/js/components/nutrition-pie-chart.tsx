import { LabelList, Pie, PieChart } from "recharts";
import { Activity } from "lucide-react";

import {
  Card,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/pie-chart";

interface NutritionData {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface NutritionPieChartProps {
  nutrition: NutritionData;
  className?: string;
  showTitle?: boolean;
  compact?: boolean;
}

export default function NutritionPieChart({ nutrition, className, showTitle = true, compact = false }: NutritionPieChartProps) {
  // Calculate macronutrient percentages
  const totalMacros = nutrition.protein + nutrition.carbs + nutrition.fat;

  const chartData = [
    {
      nutrient: "protein",
      grams: nutrition.protein,
      fill: "var(--color-protein)",
      percentage: Math.round((nutrition.protein / totalMacros) * 100)
    },
    {
      nutrient: "carbs",
      grams: nutrition.carbs,
      fill: "var(--color-carbs)",
      percentage: Math.round((nutrition.carbs / totalMacros) * 100)
    },
    {
      nutrient: "fat",
      grams: nutrition.fat,
      fill: "var(--color-fat)",
      percentage: Math.round((nutrition.fat / totalMacros) * 100)
    },
  ];

  const chartConfig = {
    grams: {
      label: "Grams",
    },
    protein: {
      label: "Protein",
      color: "var(--chart-1)",
    },
    carbs: {
      label: "Carbs",
      color: "var(--chart-2)",
    },
    fat: {
      label: "Fat",
      color: "var(--chart-3)",
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer
        config={chartConfig}
        className="[&_.recharts-text]:fill-background mx-auto aspect-square max-h-[250px]"
    >
        <PieChart>
        <ChartTooltip
            content={<ChartTooltipContent nameKey="nutrient" hideLabel />}
        />
        <Pie
            data={chartData}
            innerRadius={30}
            dataKey="grams"
            cornerRadius={8}
            paddingAngle={4}
        >
            <LabelList
            dataKey="grams"
            stroke="none"
            fontSize={12}
            fontWeight={500}
            fill="currentColor"
            formatter={(value: any) => `${value}g`}
            />
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="nutrient" payload={undefined} />} />
        </PieChart>
    </ChartContainer>
  );
}

