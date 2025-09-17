<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\UserRecipe>
 */
class UserRecipeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => \App\Models\User::factory(),
            'recipe_id' => \App\Models\Recipe::factory(),
            'unlocked' => fake()->boolean(70), // 70% chance of being unlocked
            'expiration' => fake()->boolean(60) ? fake()->dateTimeBetween('now', '+1 year') : null, // 60% chance of having expiration
            'saved' => fake()->boolean(30), // 30% chance of being saved
        ];
    }

    /**
     * Indicate that the recipe is unlocked.
     */
    public function unlocked(): static
    {
        return $this->state(fn (array $attributes) => [
            'unlocked' => true,
        ]);
    }

    /**
     * Indicate that the recipe is locked.
     */
    public function locked(): static
    {
        return $this->state(fn (array $attributes) => [
            'unlocked' => false,
        ]);
    }

    /**
     * Indicate that the recipe has an expiration date.
     */
    public function withExpiration(): static
    {
        return $this->state(fn (array $attributes) => [
            'expiration' => fake()->dateTimeBetween('now', '+1 year'),
        ]);
    }

    /**
     * Indicate that the recipe has no expiration date.
     */
    public function withoutExpiration(): static
    {
        return $this->state(fn (array $attributes) => [
            'expiration' => null,
        ]);
    }

    /**
     * Indicate that the recipe is expired.
     */
    public function expired(): static
    {
        return $this->state(fn (array $attributes) => [
            'expiration' => fake()->dateTimeBetween('-1 year', '-1 day'),
        ]);
    }

    /**
     * Indicate that the recipe is saved.
     */
    public function saved(): static
    {
        return $this->state(fn (array $attributes) => [
            'saved' => true,
        ]);
    }

    /**
     * Indicate that the recipe is not saved.
     */
    public function notSaved(): static
    {
        return $this->state(fn (array $attributes) => [
            'saved' => false,
        ]);
    }
}
