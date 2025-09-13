<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class RecipeIngredientData extends Data
{
    public function __construct(
        public int $recipe_id,
        public int $ingredient_id,
        public float $amount,
        public string $units,
        public ?IngredientData $ingredient = null,
    ) {}
}
