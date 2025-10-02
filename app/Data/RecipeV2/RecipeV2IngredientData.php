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
        public ?string $image_url = null,
    ) {}

    /**
     * Create RecipeV2IngredientData with values from ingredients config.
     */
    public static function fromConfig(string $name, string $quantity, string $unit): self
    {
        $config = config('ingredients');
        $ingredientData = null;
        
        // Find ingredient by matching name with label
        foreach ($config as $key => $data) {
            if ($data['label'] === $name) {
                $ingredientData = $data;
                break;
            }
        }
        
        return new self(
            name: $name,
            quantity: $quantity,
            unit: $unit,
            label: $ingredientData['label'] ?? null,
            image_url: $ingredientData['image_url'] ?? null,
        );
    }
}
