<?php

namespace App\Data\RecipeV2;

use App\Models\RecipeV2;
use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class RecipeV2Data extends Data
{
    public function __construct(
        public string $uuid,
        public int $user_id,
        public string $title,
        public ?string $subtitle,
        public ?string $description,
        public int $servings,
        public int $cook_time,
        public ?string $diet,
        public ?string $allergies,
        public ?string $cuisine,
        public int $spice,
        public ?string $meal_type,
        public ?int $calories,
        public ?float $protein,
        public ?float $carbs,
        public ?float $fat,
        public ?string $image_url,
        /** @var array<RecipeV2IngredientData> */
        #[DataCollectionOf(RecipeV2IngredientData::class)]
        public array $ingredients,
        /** @var array<RecipeV2EquipmentData> */
        #[DataCollectionOf(RecipeV2EquipmentData::class)]
        public array $equipment,
        /** @var array<RecipeV2InstructionData> */
        #[DataCollectionOf(RecipeV2InstructionData::class)]
        public array $instructions,
        public bool $is_draft,
        public bool $is_saved,
        public string $created_at,
        public string $updated_at,
    ) {}

    /**
     * Create RecipeV2Data from RecipeV2 model.
     */
    public static function fromModel(RecipeV2 $recipe): self
    {
        return new self(
            uuid: $recipe->uuid,
            user_id: $recipe->user_id,
            title: $recipe->title,
            subtitle: $recipe->subtitle,
            description: $recipe->description,
            servings: $recipe->servings,
            cook_time: $recipe->cook_time,
            diet: $recipe->diet,
            allergies: $recipe->allergies,
            cuisine: $recipe->cuisine,
            spice: $recipe->spice,
            meal_type: $recipe->meal_type,
            calories: $recipe->calories,
            protein: $recipe->protein,
            carbs: $recipe->carbs,
            fat: $recipe->fat,
            image_url: $recipe->image_url,
            ingredients: collect($recipe->ingredients)
                ->map(fn ($ingredient) => new RecipeV2IngredientData(
                    name: $ingredient['name'],
                    quantity: $ingredient['quantity'],
                    unit: $ingredient['unit'],
                ))
                ->all(),
            equipment: collect($recipe->equipment)
                ->map(fn ($equipment) => new RecipeV2EquipmentData(
                    name: $equipment['name'],
                ))
                ->all(),
            instructions: collect($recipe->instructions)
                ->map(fn ($instruction) => new RecipeV2InstructionData(
                    description: $instruction['description'],
                    image_url: $instruction['image_url'] ?? null,
                    substeps: collect($instruction['substeps'] ?? [])
                        ->map(fn ($substep) => new RecipeV2SubStepData(
                            description: $substep['description'],
                        ))
                        ->all(),
                ))
                ->all(),
            is_draft: $recipe->is_draft,
            is_saved: $recipe->is_saved,
            created_at: $recipe->created_at->toISOString(),
            updated_at: $recipe->updated_at->toISOString(),
        );
    }
}
