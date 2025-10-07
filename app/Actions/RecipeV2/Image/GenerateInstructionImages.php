<?php

namespace App\Actions\RecipeV2\Image;

use App\Actions\Replicate\prunnai\flux1dev;
use App\Models\RecipeV2;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Lorisleiva\Actions\Concerns\AsAction;

class GenerateInstructionImages
{
    use AsAction;

    public function handle(RecipeV2 $recipe)
    {
        $instructions = $recipe->instructions;
        $userUuid = $recipe->user->uuid;

        Log::info('Generating instruction images for recipe', ['recipe' => $recipe->title]);

        for ($i = 0; $i < count($instructions); $i++) {
            $instruction = $instructions[$i];
            $previousStep = $i == 0 ? null : $instructions[$i-1];

            // Generate the prompt
            $prompt = view('RecipeV2.Image.InstructionImagePrompt', [
                'previousStep' => $previousStep,
                'currentStep' => $instruction,
            ]);

            // Update the instruction image url to loading
            $instruction['image_url'] = 'loading';
            $instructions[$i] = $instruction;
            $recipe->update([
                'instructions' => $instructions,
            ]);

            // Run the model to generate the image
            $modelRun = flux1dev::run($prompt);
            $image = $modelRun['output'];

            // Update the recipe with the temp URL
            $instruction['image_url'] = $image;
            $instructions[$i] = $instruction;
            $recipe->update([
                'instructions' => $instructions,
            ]);

            Log::info('Instruction mage updated successfully with temp URL', ['recipe' => $recipe->title, 'instruction' => $instruction['description']]);

            // Upload the image to Spaces
            $path = config('app.env') . '/users/' . $userUuid . '/recipes/' . $recipe->uuid . '/instructions/' . ($i + 1) . '.png';
            $imageFile = Http::get($image);
            Storage::disk('spaces')->put($path, $imageFile->body());
            Log::info('Instruction image uploaded to Spaces', ['path' => $path]);

            // Update the recipe with the permanent URL
            $url = 'https://' . config('filesystems.disks.spaces.bucket') . '.' . str_replace('https://', '', config('filesystems.disks.spaces.url')) . '/' . $path;
            $instruction['image_url'] = $url;
            $instructions[$i] = $instruction;
            $recipe->update([
                'instructions' => $instructions,
            ]);
            Log::info('Instruction image updated successfully with permanent URL', ['image' => $url]);
        }

        Log::info('Instruction images generated successfully', ['recipe' => $recipe->title]);
    }
}
