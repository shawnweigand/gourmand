<?php

namespace App\Models;

use App\Data\EquipmentData;
use App\Data\IngredientData;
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
        'slug',
        'source_type',
        'source_url',
        'title',
        'subtitle',
        'ready_in_minutes',
        'nutrition',
        'servings',
        'description',
        'image',
        'equipment',
        'ingredients',
        'diets',
        'allergens',
        'trait',
        'intro_audio',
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
            'ready_in_minutes' => 'integer',
            'nutrition' => 'array',
            'servings' => 'integer',
            'equipment' => 'array',
            'ingredients' => 'array',
            'diets' => 'array',
            'allergens' => 'array',
            'instructions' => 'array',
        ];
    }

    /**
     * Get the users for the recipe.
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_recipe')
            ->using(UserRecipe::class)
            ->withPivot('unlocked', 'expiration')
            ->withTimestamps();
    }

    /**
     * Convert the model to RecipeData.
     */
    public function toData(): RecipeData
    {
        return new RecipeData(
            slug: $this->slug,
            source_type: $this->source_type,
            source_url: $this->source_url,
            title: $this->title,
            subtitle: $this->subtitle,
            ready_in_minutes: $this->ready_in_minutes,
            nutrition: new NutritionData(
                calories: $this->nutrition['calories'],
                protein: $this->nutrition['protein'],
                carbs: $this->nutrition['carbs'],
                fat: $this->nutrition['fat'],
            ),
            servings: $this->servings,
            description: $this->description,
            image: $this->image,
            equipment: collect($this->equipment)
                ->map(fn ($equipment) => new EquipmentData(
                    name: $equipment['name'],
                    image: $equipment['image'],
                ))
                ->toArray(),
            ingredients: collect($this->ingredients)
                ->map(fn ($ingredient) => new IngredientData(
                    name: $ingredient['name'],
                    image: $ingredient['image'],
                    quantity: $ingredient['quantity'],
                    unit: $ingredient['unit'],
                ))
                ->toArray(),
            diets: $this->diets,
            allergens: $this->allergens,
            trait: $this->trait,
            intro_audio: $this->intro_audio,
            instructions: collect($this->instructions)
                ->map(fn ($instruction) => new InstructionData(
                    title: $instruction['title'],
                    image: $instruction['image'],
                    substeps: collect($instruction['substeps'] ?? [])
                        ->map(fn ($substep) => new SubStepData(
                            uuid: $substep['uuid'],
                            text: $substep['text'],
                            video: $substep['video'],
                            audio: $substep['audio'],
                        ))
                        ->toArray(),
                ))
                ->toArray(),
        );
    }
}
