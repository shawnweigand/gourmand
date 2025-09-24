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
        'spice',
        'intro_audio',
        'instructions',
        'ai_enabled',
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
            'spice' => 'integer',
            'instructions' => 'array',
            'ai_enabled' => 'boolean',
        ];
    }

    /**
     * Get the route key for the model.
     */
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /**
     * Get the users for the recipe.
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_recipe')
            ->using(UserRecipe::class)
            ->withPivot('unlocked', 'expiration', 'saved')
            ->withTimestamps();
    }

    /**
     * Get the count of users who have saved this recipe.
     */
    public function savedCount(): int
    {
        return $this->users()->wherePivot('saved', true)->count();
    }
}
