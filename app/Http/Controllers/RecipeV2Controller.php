<?php

namespace App\Http\Controllers;

use App\Actions\RecipeV2\Image\GenerateCoverImage;
use App\Actions\RecipeV2\Image\GenerateInstructionImages;
use App\AiAgents\RecipeV2GeneratorAgent;
use App\AiAgents\RecipeV2PreviewGeneratorAgent;
use App\Data\RecipeV2\RecipeV2Data;
use App\Http\Requests\StoreRecipeV2Request;
use App\Models\RecipeV2;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class RecipeV2Controller extends Controller
{
    /**
     * Display the draft recipe form.
     */
    public function create(RecipeV2 $recipe): Response
    {
        // If recipe is shareable, allow access without authentication
        if ($recipe->shareable) {
            return Inertia::render('recipes/recipe', [
                'recipe' => fn () => RecipeV2Data::fromModel($recipe),
            ]);
        }

        // For non-shareable recipes, require authentication and ownership
        if (! Auth::check()) {
            abort(401, 'Authentication required');
        }

        if ($recipe->user_id != Auth::id()) {
            abort(403, 'Unauthorized access');
        }

        return Inertia::render('recipes/recipe', [
            'recipe' => fn () => RecipeV2Data::fromModel($recipe),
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
        if ($recipe->user_id != $user->id) {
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
        if ($recipe->user_id != $user->id) {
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
     * Toggle the shareable state of a recipe for the authenticated user.
     */
    public function toggleShareable(RecipeV2 $recipe): RedirectResponse
    {
        $user = Auth::user();

        if (! $user) {
            return back()->with('error', 'Unauthorized');
        }

        // Check if the recipe belongs to the user
        if ($recipe->user_id != $user->id) {
            return back()->with('error', 'Unauthorized');
        }

        // Toggle the shareable state
        $recipe->update(['shareable' => ! $recipe->shareable]);

        $message = $recipe->shareable ? 'Recipe is now public' : 'Recipe is now private';

        return back()->with([
            'success' => $message,
            'recipe_title' => $recipe->title,
            'shareable_state' => $recipe->shareable,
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

    public function generateImage(Request $request, RecipeV2 $recipe): RedirectResponse
    {

        try {
            $context = $request->context;

            $dishName = $recipe->title;
            $subtitle = $recipe->subtitle;
            $description = $recipe->description;

            if ($context === 'recipe') {
                $ingredients = array_map(fn ($item) => $item['name'], $recipe->ingredients);

                $recipe->update([
                    'image_url' => 'loading',
                ]);

                $prompt = view('RecipeV2.Image.CoverImagePrompt', [
                    'dishName' => $dishName,
                    'subtitle' => $subtitle,
                    'description' => $description,
                    'ingredients' => $ingredients,
                ])->render();

                Log::info('Dispatching image generation for recipe: '.$recipe->title);

                /** @var User $user */
                $user = Auth::user();
                GenerateCoverImage::dispatch($recipe, $prompt, $user->uuid);

                return back()->with('success', 'Image is being generated');

            }

            if ($context === 'step') {
                // Extract from inputs
                $step_index = $request->step_index;
                $instructions = $recipe->instructions;

                // Get current and previous steps
                $currentStep = $instructions[$step_index];
                $previousStep = $step_index == 0 ? null : $instructions[$step_index - 1];

                // Set image url to loading
                $currentStep['image_url'] = 'loading';
                $instructions[$step_index] = $currentStep;
                dd($instructions);
                $recipe->update([
                    'instructions' => $instructions,
                ]);

            }

            return back()->with('success', 'Image generated successfully!');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to generate image. Please try again.');
        }
    }

    /**
     * Submit a recipe prompt for AI generation.
     */
    public function submit(Request $request): RedirectResponse
    {
        $request->validate([
            'prompt' => 'required|string|max:200',
            'tags' => 'nullable|array',
        ]);

        // dd($request->all());

        $tagList = implode(', ', $request->tags ?? []);

        $userPrompt = <<<EOT
        Description: {$request->prompt}
        Tags: {$tagList}
        Generate 3 recipe titles following the given format and rules.
        EOT;

        /** @var User $user */
        $user = Auth::user();

        Log::info('Submitting recipe prompt for AI generation', [
            'user_id' => $user->id,
            'prompt' => $request->prompt,
            'tags' => $request->tags,
        ]);

        try {
            Log::info('Starting recipe title generation', [
                'user_id' => Auth::id(),
                'prompt' => $userPrompt,
            ]);

            $previewGenerator = RecipeV2PreviewGeneratorAgent::for($user->uuid);

            Log::info('Agent created, calling respond method');
            $response = $previewGenerator->respond($userPrompt);

            Log::info('Response received from agent', [
                'response_type' => gettype($response),
                'response' => $response,
            ]);

            // Check if response is null or empty
            if ($response === null || empty($response)) {
                throw new \Exception('AI agent returned null or empty response');
            }

            // Validate the response structure
            if (! is_array($response)) {
                throw new \Exception('AI agent returned invalid response type: '.gettype($response));
            }

            if (! isset($response['titles']) || ! is_array($response['titles']) || count($response['titles']) !== 3) {
                throw new \Exception('Invalid response format from AI agent - expected 3 titles, got: '.json_encode($response));
            }

            Log::info('Recipe prompt created', [
                'user_id' => Auth::id(),
                'prompt' => $userPrompt,
                'response' => $response,
            ]);

            return redirect()->back()->with('success', [
                'titles' => $response['titles'],
                'prompt' => $request->prompt,
                'tags' => $request->tags,
            ]);

        } catch (\Throwable $e) {
            Log::error('Failed to generate recipe titles', [
                'user_id' => Auth::id(),
                'prompt' => $userPrompt,
                'error' => $e->getMessage(),
                'error_type' => get_class($e),
                'trace' => $e->getTraceAsString(),
            ]);

            return redirect()->back()->with('error', 'Failed to generate recipe titles. Please try again.');
        }
    }

    public function generateRecipe(Request $request): RedirectResponse
    {

        $request->validate([
            'title' => 'required|string|max:50',
            'prompt' => 'required|string|max:200',
            'tags' => 'nullable|array',
        ]);

        /** @var User $user */
        $user = Auth::user();
        $recipeCount = $user->recipesv2()->count();

        if ($recipeCount > 5 && $user->generationsThisCycle() >= $user->currentPlanCredits() && (! in_array($user->email, ['shawnweigand1@gmail.com', 'sagemcclure1@gmail.com']))) {
            return redirect()->back()->with('error', 'You have reached the maximum number of generations for your current plan.');
        }
        // Return error if the user has 30 generations this month
        // if ($user->recipesV2()->where('created_at', '>=', now()->startOfMonth())->count() >= 30) {
        //     return redirect()->back()->with('error', 'You have reached the maximum number of 30 generations this month.');
        // }

        $tagList = implode(', ', collect($request->tags ?? [])->pluck('label')->toArray());

        $userPrompt = <<<EOT
        Create a complete, **original** recipe inspired by the following short description:
        {$request->title}

        Description: {$request->prompt}

        Tags (to guide the recipe's theme, ingredients, and style):
        {$tagList}

        The recipe should include all required fields from the structured output schema, with realistic values that match the dish described and the tags provided.
        EOT;

        Log::info('Submitting recipe prompt for AI generation', [
            'user_id' => $user->id,
            'title' => $request->title,
        ]);

        $generator = RecipeV2GeneratorAgent::for($user->uuid);
        try {
            $response = $generator->respond($userPrompt);
        } catch (\Exception $e) {
            Log::error('Failed to generate recipe', [
                'user_id' => Auth::id(),
                'title' => $request->title,
                'error' => $e->getMessage(),
            ]);

            return redirect()->back()->with('error', 'Failed to generate recipe. Please try again.');
        }

        // Extract cover image description
        $coverImageDescription = $response['cover_image_description'];

        // Create recipe
        unset($response['cover_image_description']);
        $recipe = RecipeV2::create(array_merge($response, [
            'user_id' => Auth::id(),
            'is_draft' => false,
            'is_saved' => false,
        ]));

        Log::info('Recipe generated', [
            'user_id' => Auth::id(),
            'title' => $request->title,
            'response' => $response,
        ]);

        Log::info('Dispatching image generation for recipe: '.$recipe->title);

        GenerateCoverImage::dispatch($recipe, $coverImageDescription);
        GenerateInstructionImages::dispatch($recipe);

        return redirect()->route('cookbook.recipe', $recipe)->with('success', 'Recipe generated successfully!');
    }
}
