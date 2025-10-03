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

    public function handle(RecipeV2 $recipe, string $prompt, string $userUuid)
    {

        // Run the model to generate the image
        $modelRun = flux1dev::run($prompt);
        $image = $modelRun['output'];

        // Update the recipe with the temp URL
        $recipe->update([
            'image_url' => $image,
        ]);
        //////// ITS FAILING HERE ////////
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
