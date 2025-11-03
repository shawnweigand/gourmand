<?php

namespace App\Actions\RecipeV2\Image;

use App\Actions\Replicate\prunnai\flux1dev;
use App\Models\RecipeV2;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Lorisleiva\Actions\Concerns\AsAction;

class GenerateCoverImage
{
    use AsAction;

    public function handle(RecipeV2 $recipe, string $coverImageDescription)
    {

        // Extract the data from the recipe
        $dishName = $recipe->title;
        $subtitle = $recipe->subtitle;
        $description = $recipe->description;
        $ingredients = array_map(fn($item) => $item['name'], $recipe->ingredients);
        $userUuid = $recipe->user->uuid;

        // Update the recipe with the loading image
        $recipe->update([
            'image_url' => 'loading',
        ]);

        // Generate the prompt
        // $prompt = view('RecipeV2.Image.CoverImagePrompt', [
        //     'dishName' => $dishName,
        //     'subtitle' => $subtitle,
        //     'description' => $description,
        //     'ingredients' => $ingredients,
        // ])->render();

        // Run the model to generate the image
        $modelRun = flux1dev::run($coverImageDescription);
        $image = $modelRun['output'];

        // Update the recipe with the temp URL
        $recipe->update([
            'image_url' => $image,
        ]);

        Log::info('Image updated successfully with temp URL', ['image' => $image]);

        // Upload the image to Spaces
        $path = config('app.env') . '/users/' . $userUuid . '/recipes/' . $recipe->uuid . '/cover.png';
        $imageFile = Http::get($image);
        Storage::disk('spaces')->put($path, $imageFile->body());
        Log::info('Image uploaded to Spaces', ['path' => $path]);

        // Update the recipe with the permanent URL
        $url = 'https://' . config('filesystems.disks.spaces.bucket') . '.' . str_replace('https://', '', config('filesystems.disks.spaces.url')) . '/' . $path;
        $recipe->update([
            'image_url' => $url,
        ]);
        Log::info('Image updated successfully with permanent URL', ['image' => $url]);

    }
}
