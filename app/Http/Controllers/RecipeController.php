<?php

namespace App\Http\Controllers;

use App\Data\InstructionData;
use App\Data\RecipeData;
use App\Data\SubStepData;
use App\Models\Recipe;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RecipeController extends Controller
{
    /**
     * Display the specified resource.
     */
    public function show(Recipe $recipe): \Inertia\Response
    {
        $user = Auth::user();
        $userSavedRecipeSlugs = $user ? $user->recipes()->wherePivot('saved', true)->pluck('slug')->toArray() : [];

        return Inertia::render('recipes/show', [
            'recipe' => RecipeData::from($recipe),
            'userCredits' => Auth::check() ? $user->credits : 10,
            'userSavedRecipeSlugs' => $userSavedRecipeSlugs,
        ]);
    }

    /**
     * Display a specific instruction for a recipe.
     */
    public function instruction(Recipe $recipe, string $instructionUuid): \Inertia\Response
    {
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
}