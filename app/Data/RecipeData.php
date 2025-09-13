<?php

namespace App\Data;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;

class RecipeData extends Data
{
    public function __construct(
        public int $spoonacular_id,
        public string $image,
        public string $title,
        public string $summary,
        public string $source,
        public int $ready_in_minutes,
        public int $servings,
        /** @var array<string> */
        public array $traits,
        public NutritionData $nutrition,
        /** @var array<InstructionData> */
        #[DataCollectionOf(InstructionData::class)]
        public array $instructions,
    ) {}
}
