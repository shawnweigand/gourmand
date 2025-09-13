<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Ingredient>
 */
class IngredientFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'spoonacular_id' => fake()->unique()->numberBetween(100000, 999999),
            'image' => fake()->imageUrl(200, 200, 'food'),
            'title' => fake()->words(2, true),
            'aisle' => fake()->randomElement([
                'Produce',
                'Meat',
                'Dairy',
                'Bakery',
                'Frozen',
                'Pantry',
                'Spices',
                'Beverages',
                'Snacks',
                'Canned Goods',
                'Condiments',
                'Seafood',
                'Deli',
                'Bakery',
                'International'
            ]),
        ];
    }
}
