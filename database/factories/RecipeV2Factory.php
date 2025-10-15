<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\RecipeV2>
 */
class RecipeV2Factory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'uuid' => fake()->uuid(),
            'user_id' => \App\Models\User::factory(),
            'title' => fake()->words(3, true),
            'subtitle' => fake()->sentence(),
            'description' => fake()->paragraph(),
            'servings' => fake()->numberBetween(1, 8),
            'cook_time' => fake()->numberBetween(15, 180),
            'attributes' => [
                'diet' => fake()->randomElement(['vegetarian', 'vegan', 'keto', 'paleo']),
                'allergy' => fake()->randomElement(['none', 'nuts', 'dairy', 'gluten']),
                'cuisine' => fake()->randomElement(['italian', 'mexican', 'asian', 'american']),
                'type' => fake()->randomElement(['appetizer', 'main', 'dessert', 'side']),
                'spice_level' => fake()->numberBetween(1, 5),
            ],
            'calories' => fake()->numberBetween(200, 800),
            'protein' => fake()->randomFloat(2, 10, 50),
            'carbs' => fake()->randomFloat(2, 20, 100),
            'fat' => fake()->randomFloat(2, 5, 40),
            'image_url' => fake()->imageUrl(),
            'ingredients' => [
                ['name' => fake()->word(), 'quantity' => fake()->numberBetween(1, 5), 'unit' => 'cups', 'label' => fake()->word()],
                ['name' => fake()->word(), 'quantity' => fake()->numberBetween(1, 3), 'unit' => 'tbsp', 'label' => fake()->word()],
            ],
            'equipment' => [
                ['name' => fake()->word(), 'label' => fake()->word()],
                ['name' => fake()->word(), 'label' => fake()->word()],
            ],
            'instructions' => [
                ['description' => fake()->sentence(), 'image_url' => null, 'substeps' => [
                    ['description' => fake()->sentence()],
                ]],
                ['description' => fake()->sentence(), 'image_url' => null, 'substeps' => [
                    ['description' => fake()->sentence()],
                ]],
            ],
            'is_draft' => fake()->boolean(),
            'is_saved' => fake()->boolean(),
            'shareable' => fake()->boolean(),
        ];
    }
}
