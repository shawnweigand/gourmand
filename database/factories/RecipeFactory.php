<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Recipe>
 */
class RecipeFactory extends Factory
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
            'image' => fake()->imageUrl(640, 480, 'food'),
            'title' => fake()->words(3, true),
            'summary' => fake()->paragraph(3),
            'source' => fake()->url(),
            'ready_in_minutes' => fake()->numberBetween(15, 60),
            'servings' => fake()->numberBetween(1, 8),
            'traits' => fake()->randomElements([
                'vegetarian', 'vegan', 'glutenFree', 'dairyFree', 'veryPopular'
            ], fake()->numberBetween(1, 5)),
            'nutrition' => [
                'calories' => fake()->numberBetween(200, 800),
                'carbs' => fake()->numberBetween(10, 100),
                'fat' => fake()->numberBetween(5, 50),
                'protein' => fake()->numberBetween(10, 60),
            ],
            'instructions' => collect(range(1, fake()->numberBetween(3, 6)))
                ->map(fn ($order) => [
                    'order' => $order,
                    'step' => fake()->paragraph(2),
                    'subSteps' => fake()->boolean(30) ? collect(range(1, fake()->numberBetween(2, 4)))
                        ->map(fn ($subOrder) => [
                            'order' => $subOrder,
                            'step' => fake()->sentence(8),
                        ])
                        ->toArray() : [],
                ])
                ->toArray(),
        ];
    }
}
