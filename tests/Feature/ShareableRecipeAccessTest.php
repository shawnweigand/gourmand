<?php

use App\Models\RecipeV2;
use App\Models\User;

it('allows unauthenticated access to shareable recipes', function () {
    $user = User::factory()->create();
    $shareableRecipe = RecipeV2::factory()->create([
        'user_id' => $user->id,
        'shareable' => true,
    ]);

    $response = $this->get(route('cookbook.recipe', $shareableRecipe));

    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page
        ->component('recipes/recipe')
        ->has('recipe')
    );
});

it('requires authentication for non-shareable recipes', function () {
    $user = User::factory()->create();
    $privateRecipe = RecipeV2::factory()->create([
        'user_id' => $user->id,
        'shareable' => false,
    ]);

    $response = $this->get(route('cookbook.recipe', $privateRecipe));

    $response->assertStatus(401);
});

it('allows authenticated users to access their own non-shareable recipes', function () {
    $user = User::factory()->create();
    $privateRecipe = RecipeV2::factory()->create([
        'user_id' => $user->id,
        'shareable' => false,
    ]);

    $response = $this->actingAs($user)->get(route('cookbook.recipe', $privateRecipe));

    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page
        ->component('recipes/recipe')
        ->has('recipe')
    );
});

it('denies access to other users non-shareable recipes', function () {
    $owner = User::factory()->create();
    $otherUser = User::factory()->create();
    $privateRecipe = RecipeV2::factory()->create([
        'user_id' => $owner->id,
        'shareable' => false,
    ]);

    $response = $this->actingAs($otherUser)->get(route('cookbook.recipe', $privateRecipe));

    $response->assertStatus(403);
});

it('allows authenticated users to access shareable recipes', function () {
    $owner = User::factory()->create();
    $otherUser = User::factory()->create();
    $shareableRecipe = RecipeV2::factory()->create([
        'user_id' => $owner->id,
        'shareable' => true,
    ]);

    $response = $this->actingAs($otherUser)->get(route('cookbook.recipe', $shareableRecipe));

    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page
        ->component('recipes/recipe')
        ->has('recipe')
    );
});
