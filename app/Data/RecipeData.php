<?php

namespace App\Data;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;

class RecipeData extends Data
{
    public function __construct(
        public string $slug,
        public ?string $source_type,
        public ?string $source_url,
        public string $title,
        public string $subtitle,
        public int $ready_in_minutes,
        public NutritionData $nutrition,
        public int $servings,
        public string $description,
        public string $image,
        /** @var array<EquipmentData> */
        #[DataCollectionOf(EquipmentData::class)]
        public array $equipment,
        /** @var array<IngredientData> */
        #[DataCollectionOf(IngredientData::class)]
        public array $ingredients,
        /** @var array<string> */
        public array $diets,
        /** @var array<string> */
        public array $allergens,
        public ?string $trait,
        public ?string $intro_audio,
        /** @var array<InstructionData> */
        #[DataCollectionOf(InstructionData::class)]
        public array $instructions,
    ) {}
}
