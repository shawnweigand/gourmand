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
            'slug' => fake()->unique()->slug(),
            'source_type' => fake()->boolean(70) ? fake()->randomElement(['website', 'book', 'magazine', 'video', 'app']) : null,
            'source_url' => fake()->boolean(70) ? fake()->url() : null,
            'title' => fake()->words(3, true),
            'subtitle' => fake()->sentence(6),
            'ready_in_minutes' => fake()->numberBetween(15, 120),
            'nutrition' => [
                'calories' => fake()->numberBetween(200, 800),
                'protein' => fake()->numberBetween(10, 50),
                'carbs' => fake()->numberBetween(20, 80),
                'fat' => fake()->numberBetween(5, 40),
                'sugar' => fake()->numberBetween(2, 25),
            ],
            'servings' => fake()->numberBetween(1, 8),
            'description' => fake()->paragraph(3),
            'image' => fake()->imageUrl(640, 480, 'food'),
            'equipment' => collect(range(1, fake()->numberBetween(2, 5)))
                ->map(fn () => [
                    'name' => fake()->words(2, true),
                    'image' => fake()->imageUrl(200, 200, 'kitchen'),
                ])
                ->toArray(),
            'ingredients' => collect(range(1, fake()->numberBetween(5, 12)))
                ->map(fn () => [
                    'name' => fake()->words(2, true),
                    'image' => fake()->imageUrl(100, 100, 'food'),
                    'quantity' => fake()->numberBetween(1, 4) . fake()->randomElement(['', '.5', '.25', '.75']),
                    'unit' => fake()->randomElement(['cup', 'tbsp', 'tsp', 'oz', 'lb', 'g', 'ml', 'piece', 'slice']),
                ])
                ->toArray(),
            'diets' => fake()->randomElements([
                'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'keto', 'paleo', 'low-carb', 'high-protein'
            ], fake()->numberBetween(0, 3)),
            'allergens' => fake()->randomElements([
                'nuts', 'dairy', 'eggs', 'soy', 'wheat', 'fish', 'shellfish'
            ], fake()->numberBetween(0, 2)),
            'trait' => fake()->boolean(30) ? fake()->randomElement(['popular', 'trending', 'featured', 'classic', 'seasonal']) : null,
            'intro_audio' => fake()->boolean(30) ? fake()->url() : null,
            'instructions' => collect(range(1, fake()->numberBetween(3, 8)))
                ->map(fn () => [
                    'title' => fake()->words(3, true),
                    'image' => fake()->imageUrl(400, 300, 'cooking'),
                    'substeps' => fake()->boolean(40) ? collect(range(1, fake()->numberBetween(2, 5)))
                        ->map(fn () => [
                            'uuid' => fake()->uuid(),
                            'text' => fake()->sentence(fake()->numberBetween(8, 15)),
                            'video' => fake()->url(),
                            'audio' => fake()->url(),
                        ])
                        ->toArray() : [],
                ])
                ->toArray(),
        ];
    }
}
