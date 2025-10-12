<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class StoreRecipeV2Request extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return Auth::check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $cookingVerbs = ['add', 'mix', 'stir', 'heat', 'cook', 'chop', 'slice', 'bake', 'fry', 'boil', 'grill', 'season', 'combine', 'pour', 'peel', 'mince']; 
        return [
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'servings' => ['required', 'integer', 'min:1'],
            'cook_time' => ['required', 'integer', 'min:1'],
            'diet' => ['nullable', 'string', 'in:none,vegetarian,vegan,pescatarian,keto,paleo,gluten-free,dairy-free'],
            'allergies' => ['nullable', 'string', 'in:none,nut-free,dairy-free,egg-free,fish-free,shellfish-free,soy-free,gluten-free'],
            'cuisine' => ['nullable', 'string', 'in:american,italian,chinese,mexican,indian,japanese,french,thai,greek,spanish,korean,mediterranean'],
            'spice' => ['nullable', 'integer', 'min:0', 'max:5'],
            'meal_type' => ['nullable', 'string', 'in:breakfast,brunch,lunch,dinner,snack,dessert,appetizer,side-dish,beverage'],
            'calories' => ['nullable', 'integer', 'min:0'],
            'protein' => ['nullable', 'numeric', 'min:0'],
            'carbs' => ['nullable', 'numeric', 'min:0'],
            'fat' => ['nullable', 'numeric', 'min:0'],
            'ingredients' => ['required', 'array', 'min:1'],
            'ingredients.*.name' => ['required', 'string'],
            'ingredients.*.quantity' => ['required', 'numeric', 'min:0'],
            'ingredients.*.unit' => ['required', 'string'],
            'equipment' => ['nullable', 'array'],
            'equipment.*.name' => ['required', 'string'],
            'instructions' => ['required', 'array', 'min:1', 'max:6'],
            'instructions.*.description' => ['required', 'string'],//, 'min:4', 'regex:/\b(' . implode('|', $cookingVerbs) . ')\b/i'],
            'instructions.*.substeps' => ['nullable', 'array', 'max:3'],
            'instructions.*.substeps.*.description' => ['required', 'string'],//, 'min:4', 'regex:/\b(' . implode('|', $cookingVerbs) . ')\b/i'],
        ];
    }

    /**
     * Get custom error messages for validation rules.
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Recipe title is required.',
            'subtitle.required' => 'Recipe subtitle is required.',
            'description.required' => 'Recipe description is required.',
            'servings.required' => 'Number of servings is required.',
            'servings.min' => 'Servings must be at least 1.',
            'cook_time.required' => 'Cook time is required.',
            'cook_time.min' => 'Cook time must be at least 1 minute.',
            'ingredients.required' => 'At least one ingredient is required.',
            'ingredients.min' => 'At least one ingredient is required.',
            'ingredients.*.name.required' => 'Ingredient name is required.',
            'ingredients.*.quantity.required' => 'Ingredient quantity is required.',
            'ingredients.*.unit.required' => 'Ingredient unit is required.',
            'equipment.*.name.required' => 'Equipment name is required.',
            'instructions.required' => 'At least one instruction is required.',
            'instructions.min' => 'At least one instruction is required.',
            'instructions.max' => 'Maximum 6 instructions allowed.',
            'instructions.*.description.required' => 'Instruction description is required.',
            'instructions.*.description.min' => 'Instruction description must be at least 4 characters.',
            'instructions.*.description.regex' => 'Instruction description must contain a cooking verb.',
            'instructions.*.substeps.max' => 'Maximum 3 sub-steps per instruction.',
            'instructions.*.substeps.*.description.required' => 'Sub-step description is required.',
            'instructions.*.substeps.*.description.min' => 'Sub-step description must be at least 4 characters.',
            'instructions.*.substeps.*.description.regex' => 'Sub-step description must contain a cooking verb.',
            'spice.min' => 'Spice level must be between 0 and 5.',
            'spice.max' => 'Spice level must be between 0 and 5.',
            'calories.min' => 'Calories cannot be negative.',
            'protein.min' => 'Protein cannot be negative.',
            'carbs.min' => 'Carbs cannot be negative.',
            'fat.min' => 'Fat cannot be negative.',
        ];
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator($validator): void
    {
        $validator->after(function ($validator) {
            $errors = $validator->errors();
            
            // Consolidate ingredient errors - only show each type once
            $hasIngredientNameErrors = collect($errors->keys())->filter(fn($key) => str_contains($key, 'ingredients.') && str_contains($key, '.name'))->isNotEmpty();
            $hasIngredientQuantityErrors = collect($errors->keys())->filter(fn($key) => str_contains($key, 'ingredients.') && str_contains($key, '.quantity'))->isNotEmpty();
            $hasIngredientUnitErrors = collect($errors->keys())->filter(fn($key) => str_contains($key, 'ingredients.') && str_contains($key, '.unit'))->isNotEmpty();
            
            // Remove all individual ingredient errors
            collect($errors->keys())->filter(fn($key) => str_contains($key, 'ingredients.'))->each(fn($key) => $errors->forget($key));
            
            // Add consolidated messages only once
            if ($hasIngredientNameErrors) {
                $errors->add('ingredients', 'Ingredient name is required.');
            }
            if ($hasIngredientQuantityErrors) {
                $errors->add('ingredients', 'Ingredient quantity is required.');
            }
            if ($hasIngredientUnitErrors) {
                $errors->add('ingredients', 'Ingredient unit is required.');
            }
            
            // Consolidate equipment errors
            $hasEquipmentNameErrors = collect($errors->keys())->filter(fn($key) => str_contains($key, 'equipment.') && str_contains($key, '.name'))->isNotEmpty();
            if ($hasEquipmentNameErrors) {
                collect($errors->keys())->filter(fn($key) => str_contains($key, 'equipment.'))->each(fn($key) => $errors->forget($key));
                $errors->add('equipment', 'Equipment name is required.');
            }
            
            // Consolidate instruction errors - only consolidate required errors
            $hasInstructionRequiredErrors = collect($errors->keys())->filter(fn($key) => str_contains($key, 'instructions.') && str_contains($key, '.description.required'))->isNotEmpty();
            if ($hasInstructionRequiredErrors) {
                collect($errors->keys())->filter(fn($key) => str_contains($key, 'instructions.') && str_contains($key, '.description.required'))->each(fn($key) => $errors->forget($key));
                $errors->add('instructions', 'Instruction description is required.');
            }
            
            // Consolidate substep errors - only consolidate required errors
            $hasSubstepRequiredErrors = collect($errors->keys())->filter(fn($key) => str_contains($key, 'substeps.') && str_contains($key, '.description.required'))->isNotEmpty();
            if ($hasSubstepRequiredErrors) {
                collect($errors->keys())->filter(fn($key) => str_contains($key, 'substeps.') && str_contains($key, '.description.required'))->each(fn($key) => $errors->forget($key));
                $errors->add('instructions', 'Sub-step description is required.');
            }
        });
    }
}
