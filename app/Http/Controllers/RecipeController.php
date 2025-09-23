<?php

namespace App\Http\Controllers;

use App\Data\InstructionData;
use App\Data\RecipeData;
use App\Data\SubStepData;
use App\Models\Recipe;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RecipeController extends Controller
{
    /**
     * Display the specified resource.
     */
    public function show(Recipe $recipe): \Inertia\Response
    {
        /** @var User|null $user */
        $user = Auth::user();
        $userSavedRecipeSlugs = $user ? $user->recipes()->wherePivot('saved', true)->pluck('slug')->toArray() : [];

        return Inertia::render('recipes/show', [
            'recipe' => RecipeData::from($recipe),
            'userCredits' => Auth::check() && $user ? $user->credits : 10,
            'userSavedRecipeSlugs' => $userSavedRecipeSlugs,
        ]);
    }

    /**
     * Display a specific instruction for a recipe.
     */
    public function instruction(Recipe $recipe, string $instructionUuid): \Inertia\Response
    {
        // Check if AI is enabled for this recipe
        if (! $recipe->ai_enabled) {
            abort(403, 'AI features are not enabled for this recipe');
        }

        $recipeData = RecipeData::from($recipe);

        // Find the instruction by UUID
        $foundInstruction = null;
        $instructionIndex = null;

        // Collect all instructions for navigation
        foreach ($recipeData->instructions as $index => $instruction) {
            if ($instruction->uuid === $instructionUuid) {
                $foundInstruction = $instruction;
                $instructionIndex = $index;
            }
        }

        if (! $foundInstruction) {
            abort(404, 'Instruction not found');
        }

        return Inertia::render('recipes/instruction', [
            'recipe' => $recipeData,
            'instruction' => InstructionData::from($foundInstruction),
            'currentInstructionIndex' => $instructionIndex,
        ]);
    }

    /**
     * Toggle the saved state of a recipe for the authenticated user.
     */
    public function toggleSave(Recipe $recipe): \Illuminate\Http\RedirectResponse
    {
        /** @var User|null $user */
        $user = Auth::user();

        if (!$user) {
            return back()->with('error', 'Unauthorized');
        }

        // Check if the recipe is already saved
        $isCurrentlySaved = $user->recipes()->where('recipe_id', $recipe->id)->wherePivot('saved', true)->exists();

        if ($isCurrentlySaved) {
            // If it's saved, we can either detach completely or just update the saved status
            // Let's update the pivot to set saved = false to keep the relationship but mark as unsaved
            $user->recipes()->updateExistingPivot($recipe->id, ['saved' => false]);
            $message = 'Recipe removed from saved recipes';
            $savedState = false;
        } else {
            // Check if relationship exists but not saved
            if ($user->recipes()->where('recipe_id', $recipe->id)->exists()) {
                // Update existing pivot to set saved = true
                $user->recipes()->updateExistingPivot($recipe->id, ['saved' => true]);
            } else {
                // Create new relationship with saved = true and unlocked = true
                $user->recipes()->attach($recipe->id, ['saved' => true, 'unlocked' => true]);
            }
            $message = 'Recipe saved successfully!';
            $savedState = true;
        }

        return back()->with([
            'success' => $message,
            'recipe_title' => $recipe->title,
            'saved_state' => $savedState
        ]);
    }
}