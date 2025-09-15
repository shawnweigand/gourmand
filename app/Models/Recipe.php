<?php

namespace App\Models;

use App\Data\InstructionData;
use App\Data\NutritionData;
use App\Data\RecipeData;
use App\Data\SubStepData;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Recipe extends Model
{
    /** @use HasFactory<\Database\Factories\RecipeFactory> */
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'spoonacular_id',
        'image',
        'title',
        'summary',
        'source',
        'ready_in_minutes',
        'servings',
        'traits',
        'nutrition',
        'instructions',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected function casts(): array
    {
        return [
            'spoonacular_id' => 'integer',
            'ready_in_minutes' => 'integer',
            'servings' => 'integer',
            'traits' => 'array',
            'nutrition' => 'array',
            'instructions' => 'array',
        ];
    }

    /**
     * Get the ingredients for the recipe.
     */
    public function ingredients(): BelongsToMany
    {
        return $this->belongsToMany(Ingredient::class, 'ingredient_recipe')
            ->withPivot('amount', 'units')
            ->withTimestamps();
    }

    /**
     * Convert the model to RecipeData.
     */
    public function toData(): RecipeData
    {
        return new RecipeData(
            spoonacular_id: $this->spoonacular_id,
            image: $this->image,
            title: $this->title,
            summary: $this->summary,
            source: $this->source,
            ready_in_minutes: $this->ready_in_minutes,
            servings: $this->servings,
            traits: $this->traits,
            nutrition: new NutritionData(
                calories: $this->nutrition['calories'],
                carbs: $this->nutrition['carbs'],
                fat: $this->nutrition['fat'],
                protein: $this->nutrition['protein'],
            ),
            instructions: collect($this->instructions)
                ->map(fn ($instruction) => new InstructionData(
                    order: $instruction['order'],
                    step: $instruction['step'],
                    subSteps: collect($instruction['subSteps'] ?? [])
                        ->map(fn ($subStep) => new SubStepData(
                            order: $subStep['order'],
                            step: $subStep['step'],
                        ))
                        ->toArray(),
                ))
                ->toArray(),
        );
    }
}
