<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class KitchenBuilderController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        Log::info('KitchenBuilderController called - START');
        
        /** @var User $user */
        $user = Auth::user();
        
        Log::info('KitchenBuilderController called', [
            'user_id' => $user?->id,
            'user_exists' => $user !== null
        ]);
                
        $builderData = [
            'recipe_1' => [
                'title' => '',
                'description' => '',
            ],
            'recipe_2' => [
                'title' => '',
                'description' => '',
            ],
            'recipe_3' => [
                'title' => '',
                'description' => '',
            ],
        ];

        Log::info('Attempting to update builder', [
            'user_id' => $user->id,
            'builder_data' => $builderData
        ]);

        $result = $user->update(['builder' => $builderData]);

        Log::info('Update result', [
            'user_id' => $user->id,
            'update_successful' => $result,
            'builder_after_update' => $user->fresh()->builder
        ]);

        return redirect()->route('kitchen.builder');
    }
}
