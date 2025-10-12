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
        public ?string $label = null,
    ) {}

    /**
     * Create RecipeV2IngredientData with basic ingredient information.
     */
    public static function fromConfig(string $name, string $quantity, string $unit, string $label): self
    {
        return new self(
            name: $name,
            quantity: $quantity,
            unit: $unit,
            label: $label,
        );
    }
}
