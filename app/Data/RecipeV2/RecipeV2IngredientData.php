<?php

namespace App\Data\RecipeV2;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class RecipeV2IngredientData extends Data
{
    public function __construct(
        public string $name,
        public string $quantity,
        public string $unit,
    ) {}
}
