<?php

namespace App\Models;

use App\Data\IngredientData;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Ingredient extends Model
{
    /** @use HasFactory<\Database\Factories\IngredientFactory> */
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
        'aisle',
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
        ];
    }

    /**
     * Get the recipes that use this ingredient.
     */
    public function recipes(): BelongsToMany
    {
        return $this->belongsToMany(Recipe::class, 'ingredient_recipe')
            ->withPivot('amount', 'units')
            ->withTimestamps();
    }

    /**
     * Convert the model to IngredientData.
     */
    public function toData(): IngredientData
    {
        return new IngredientData(
            spoonacular_id: $this->spoonacular_id,
            image: $this->image,
            title: $this->title,
            aisle: $this->aisle,
        );
    }
}
