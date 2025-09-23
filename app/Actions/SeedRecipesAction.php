<?php

namespace App\Actions;

use App\Models\Ingredient;
use App\Models\Recipe;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class SeedRecipesAction
{
    /**
     * Execute the action to seed recipes with ingredients.
     */
    public function execute(int $count = 1): Collection
    {
        // Create some ingredients first
        $ingredients = $this->createIngredients();

        $recipes = collect();

        for ($i = 0; $i < $count; $i++) {
            $recipe = Recipe::factory()->create();

            // Attach 3-7 random ingredients to each recipe with amounts and units
            $selectedIngredients = $ingredients->random(rand(3, 7));

            $ingredientData = $selectedIngredients->mapWithKeys(function ($ingredient) {
                return [
                    $ingredient->id => [
                        'amount' => $this->generateAmount(),
                        'units' => $this->generateUnits(),
                    ]
                ];
            });

            $recipe->ingredients()->sync($ingredientData);

            // Debug: Verify the relationship was created
            $ingredientCount = $recipe->ingredients()->count();
            Log::info("Recipe {$recipe->id} has {$ingredientCount} ingredients");

            // Debug: Log some pivot data
            $firstIngredient = $recipe->ingredients()->first();
            if ($firstIngredient) {
                Log::info("First ingredient for recipe {$recipe->id}: {$firstIngredient->title} - {$firstIngredient->pivot->amount} {$firstIngredient->pivot->units}");
            }

            $recipes->push($recipe);
        }

        // Debug: Verify pivot table data
        $this->verifyPivotTableData($recipes);

        return $recipes;
    }

    /**
     * Create a collection of ingredients.
     */
    private function createIngredients(): Collection
    {
        // Create 15 ingredients to choose from
        return Ingredient::factory(15)->create();
    }

    /**
     * Generate a random amount for ingredients.
     */
    private function generateAmount(): float
    {
        $amounts = [
            0.125, 0.25, 0.33, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0, 2.25, 2.5, 2.75, 3.0, 4.0, 5.0
        ];

        return fake()->randomElement($amounts);
    }

    /**
     * Generate random units for ingredients.
     */
    private function generateUnits(): string
    {
        $units = [
            'cup', 'cups', 'tablespoon', 'tablespoons', 'teaspoon', 'teaspoons',
            'pound', 'pounds', 'ounce', 'ounces', 'gram', 'grams', 'kilogram', 'kilograms',
            'piece', 'pieces', 'slice', 'slices', 'clove', 'cloves', 'can', 'cans',
            'bottle', 'bottles', 'package', 'packages', 'pinch', 'dash', 'splash'
        ];

        return fake()->randomElement($units);
    }

    /**
     * Verify that the pivot table data was created correctly.
     */
    private function verifyPivotTableData(Collection $recipes): void
    {
        $pivotData = DB::table('ingredient_recipe')
            ->whereIn('recipe_id', $recipes->pluck('id'))
            ->get();

        Log::info("Pivot table has {$pivotData->count()} records");

        foreach ($pivotData as $pivot) {
            Log::info("Pivot: Recipe {$pivot->recipe_id} -> Ingredient {$pivot->ingredient_id} ({$pivot->amount} {$pivot->units})");
        }
    }
}
