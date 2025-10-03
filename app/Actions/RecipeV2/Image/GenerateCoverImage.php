<?php

namespace App\Actions\RecipeV2\Image;

use App\Actions\Replicate\prunnai\flux1dev;
use App\Models\RecipeV2;
use Illuminate\Support\Facades\Log;
use Lorisleiva\Actions\Concerns\AsAction;

class GenerateCoverImage
{
    use AsAction;

    public function handle(RecipeV2 $recipe, string $prompt)
    {
        
        $modelRun = flux1dev::run($prompt);
        $image = $modelRun['output'];

        Log::info('Image generated successfully', ['image' => $image]);

        $recipe->update([
            'image_url' => $image,
        ]);

        // Run job to send image to DO bucket and update image_url again
    }
}
