<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SaveUserPreferencesController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $validated = $request->validate([
            'diet' => 'required|array',
            'diet.*' => 'required|string|in:Vegetarian,Vegan,Pescatarian,Keto,Gluten-free,Dairy-free,None',
            'allergies' => 'required|array',
            'allergies.*' => 'required|string|in:Peanuts / Tree nuts,Milk / Dairy,Eggs,Fish,Shellfish,Wheat,Soy,None',
            'cuisine' => 'required|string|in:Italian,Chinese,Mexican,Indian,Japanese,French,Thai,Greek,American,Spanish,Korean,Any',
            'spice' => 'required|string|in:None,Mild,Medium,Spicy,Hot',
            'calorie' => 'required|string|in:Lose Weight,Maintain,Gain Weight',
            'time' => 'required|string|in:15 min,30 min,45 min,60 min',
            'serving' => 'required|string|in:1,2,3,4',
            'mealType' => 'required|string|in:Breakfast,Lunch,Dinner,Snack,Any',
        ]);

        $user = Auth::user();

        if (!$user) {
            return back()->withErrors(['auth' => 'You must be logged in to save preferences.']);
        }

        // Handle diet preferences - if empty array, set to ["None"]
        if (empty($validated['diet'])) {
            $validated['diet'] = ['None'];
        }

        // Handle allergies - if empty array, set to ["None"]
        if (empty($validated['allergies'])) {
            $validated['allergies'] = ['None'];
        }

        // Filter out empty values and create a clean preferences array
        $preferences = array_filter($validated, function ($value) {
            return !is_null($value) && $value !== '';
        });

        // Remove empty arrays (but keep arrays with "None")
        $preferences = array_filter($preferences, function ($value) {
            return !is_array($value) || !empty($value);
        });

        DB::table('users')
            ->where('id', $user->id)
            ->update(['preferences' => json_encode($preferences)]);

        return back()->with('success', 'Your preferences have been saved successfully!');
    }
}
