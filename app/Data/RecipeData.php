<?php

namespace App\Data;

use App\Models\Recipe;
use Carbon\Carbon;
use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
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
        public bool $ai_enabled,
    ) {}

    /**
     * Create RecipeData from Recipe model.
     */
    public static function fromModel(Recipe $recipe): self
    {
        return new self(
            slug: $recipe->slug,
            source_type: $recipe->source_type,
            source_url: $recipe->source_url,
            title: $recipe->title,
            subtitle: $recipe->subtitle,
            ready_in_minutes: $recipe->ready_in_minutes,
            nutrition: new NutritionData(
                calories: $recipe->nutrition['calories'],
                protein: $recipe->nutrition['protein'],
                carbs: $recipe->nutrition['carbs'],
                fat: $recipe->nutrition['fat'],
            ),
            servings: $recipe->servings,
            description: $recipe->description,
            image: $recipe->image,
            equipment: collect($recipe->equipment)
                ->map(fn ($equipment) => new EquipmentData(
                    name: $equipment['name'],
                    image: $equipment['image'],
                ))
                ->all(),
            ingredients: collect($recipe->ingredients)
                ->map(fn ($ingredient) => new IngredientData(
                    name: $ingredient['name'],
                    image: $ingredient['image'],
                    quantity: $ingredient['quantity'],
                    unit: $ingredient['unit'],
                ))
                ->all(),
            diets: $recipe->diets,
            allergens: $recipe->allergens,
            trait: self::calculateTrait($recipe),
            intro_audio: $recipe->intro_audio,
            instructions: collect($recipe->instructions)
                ->map(fn ($instruction) => new InstructionData(
                    uuid: $instruction['uuid'] ?? \Illuminate\Support\Str::uuid()->toString(),
                    title: $instruction['title'],
                    image: $instruction['image'],
                    substeps: collect($instruction['substeps'] ?? [])
                        ->map(fn ($substep) => new SubStepData(
                            text: $substep['text'],
                            video: $substep['video'],
                            audio: $substep['audio'],
                        ))
                        ->all(),
                ))
                ->all(),
            ai_enabled: $recipe->ai_enabled,
        );
    }

    /**
     * Calculate the trait for a recipe based on creation date and saved count.
     */
    private static function calculateTrait(Recipe $recipe): ?string
    {

        // Check if recipe is "popular" (10 or more users have saved it)
        if ($recipe->savedCount() >= 10) {
            return 'popular';
        }

        // Check if recipe is "new" (created within the last 30 days)
        if ($recipe->created_at && $recipe->created_at->greaterThan(Carbon::now()->subDays(30))) {
            return 'new';
        }

        return null;
    }
}
