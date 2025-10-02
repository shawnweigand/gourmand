<?php

namespace App\Http\Controllers;

use App\Data\RecipeV2\RecipeV2Data;
use App\Http\Requests\StoreRecipeV2Request;
use App\Models\RecipeV2;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;

class RecipeV2Controller extends Controller
{
    /**
     * Display the draft recipe form.
     */
    public function create(RecipeV2 $recipe): Response
    {
        if ($recipe->user_id !== Auth::id()) {
            abort(403);
        }

        return Inertia::render('recipes/recipe', [
            'recipe' => RecipeV2Data::fromModel($recipe),
        ]);
    }

    /**
     * Store a newly created recipe in storage.
     */
    public function store(StoreRecipeV2Request $request): RedirectResponse
    {
        $recipe = RecipeV2::create([
            'uuid' => Str::uuid(),
            'user_id' => Auth::id(),
            'title' => $request->title,
            'subtitle' => $request->subtitle,
            'description' => $request->description,
            'servings' => $request->servings,
            'cook_time' => $request->cook_time,
            'attributes' => [
                'diet' => $request->diet,
                'allergy' => $request->allergy,
                'cuisine' => $request->cuisine,
                'type' => $request->type,
                'spice_level' => $request->spice_level,
            ],
            'calories' => $request->calories,
            'protein' => $request->protein,
            'carbs' => $request->carbs,
            'fat' => $request->fat,
            'image_url' => $request->image_url ?? null,
            'ingredients' => $request->ingredients,
            'equipment' => $request->equipment,
            'instructions' => $request->instructions,
            'is_draft' => true,
            'is_saved' => false,
        ]);

        return redirect()->route('cookbook.recipe', $recipe);
    }

    /**
     * Display the specified recipe.
     */
    public function show(RecipeV2 $recipe): Response
    {
        return Inertia::render('recipes/show', [
            'recipe' => RecipeV2Data::fromModel($recipe),
        ]);
    }

    /**
     * Show the form for editing the specified recipe.
     */
    public function edit(RecipeV2 $recipe)// : Response
    {
        // $this->authorize('update', $recipe);

        // return Inertia::render('recipes/edit', [
        //     'recipe' => RecipeV2Data::fromModel($recipe),
        // ]);
    }

    /**
     * Update the specified recipe in storage.
     */
    public function update(StoreRecipeV2Request $request, RecipeV2 $recipe)// : RedirectResponse
    {
        // $this->authorize('update', $recipe);

        // $recipe->update([
        //     'title' => $request->title,
        //     'subtitle' => $request->subtitle,
        //     'description' => $request->description,
        //     'servings' => $request->servings,
        //     'cook_time' => $request->cook_time,
        //     'attributes' => [
        //         'diet' => $request->diet,
        //         'allergy' => $request->allergy,
        //         'cuisine' => $request->cuisine,
        //         'type' => $request->type,
        //         'spice_level' => $request->spice_level,
        //     ],
        //     'calories' => $request->calories,
        //     'protein' => $request->protein,
        //     'carbs' => $request->carbs,
        //     'fat' => $request->fat,
        //     'ingredients' => $request->ingredients,
        //     'equipment' => $request->equipment,
        //     'instructions' => $request->instructions,
        // ]);

        // return redirect()->route('recipes.show', $recipe)
        //     ->with('success', 'Recipe updated successfully!');
    }

    /**
     * Toggle the saved state of a recipe for the authenticated user.
     */
    public function toggleSave(RecipeV2 $recipe): RedirectResponse
    {
        $user = Auth::user();

        if (! $user) {
            return back()->with('error', 'Unauthorized');
        }

        // Check if the recipe belongs to the user
        if ($recipe->user_id !== $user->id) {
            return back()->with('error', 'Unauthorized');
        }

        // Toggle the saved state
        $recipe->update(['is_saved' => ! $recipe->is_saved]);

        $message = $recipe->is_saved ? 'Recipe saved to cookbook' : 'Recipe removed from cookbook';

        return back()->with([
            'success' => $message,
            'recipe_title' => $recipe->title,
            'saved_state' => $recipe->is_saved,
        ]);
    }

    /**
     * Toggle the draft state of a recipe for the authenticated user.
     */
    public function toggleDraft(RecipeV2 $recipe): RedirectResponse
    {
        $user = Auth::user();

        if (! $user) {
            return back()->with('error', 'Unauthorized');
        }

        // Check if the recipe belongs to the user
        if ($recipe->user_id !== $user->id) {
            return back()->with('error', 'Unauthorized');
        }

        // Toggle the draft state
        $recipe->update(['is_draft' => ! $recipe->is_draft]);

        $message = $recipe->is_draft ? 'Recipe moved to drafts' : 'Recipe published';

        return back()->with([
            'success' => $message,
            'recipe_title' => $recipe->title,
            'draft_state' => $recipe->is_draft,
        ]);
    }

    /**
     * Remove the specified recipe from storage.
     */
    public function destroy(RecipeV2 $recipe)// : RedirectResponse
    {
        // $this->authorize('delete', $recipe);

        // $recipe->delete();

        // return redirect()->route('kitchen')
        //     ->with('success', 'Recipe deleted successfully!');
    }

    public function generateImage(Request $request, RecipeV2 $recipe)
    {
        // Log the request data for debugging
        dd($request->all());


        // TODO: Implement AI image generation logic
        // This will handle generating images for:
        // - Recipe cover image (when step_index is null)
        // - Specific instruction steps (when step_index is provided)

        return response()->json([
            'success' => true,
            'message' => 'Image generation request received',
            'recipe_uuid' => $recipe->uuid,
            'step_index' => $request->input('step_index'),
            'context' => $request->input('context', 'recipe'),
        ]);
    }
}
