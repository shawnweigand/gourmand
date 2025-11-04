<?php

use App\Data\PreferencesData;
use App\Data\RecipeData;
use App\Data\RecipeV2\RecipeV2Data;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\EmailSubmissionController;
use App\Http\Controllers\KitchenBuilderController;
use App\Http\Controllers\RecipeController;
use App\Http\Controllers\RecipeV2Controller;
use App\Http\Controllers\SaveUserPreferencesController;
use App\Models\Recipe;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Socialite\Facades\Socialite;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

// Use to only access when subscribed -> Route::get('/example', function () {...})->middleware([Subscribed::class]);

Route::get('/', function () {
    return Inertia::render('landing');
})->name('home');

// Email submission route
Route::post('/email/submit', EmailSubmissionController::class)->name('email.submit');

// User preferences route
Route::post('/preferences/save', SaveUserPreferencesController::class)->name('preferences.save')->middleware('auth');

// WorkOS
Route::middleware([
    'auth',
    ValidateSessionWithWorkOS::class,
])->group(function () {
    Route::get('kitchen', function () {
        /** @var User $user */
        $user = Auth::user();

        // if (!is_null($user->builder)) {
        //     return redirect()->route('kitchen.builder');
        // }
        $diets = config('recipe.diet');
        $cuisines = config('recipe.cuisine');
        $types = config('recipe.type');
        $other = config('recipe.other');

        // Flatten the nested arrays to get simple arrays of objects with label and emoji
        $allConfigs = array_merge($diets, $cuisines, $types, $other);
        $tags = array_values($allConfigs);

        $recipeCount = $user->recipesv2()->count();
        $subscription = $user->subscriptions->first();
        $freeGenerations = $subscription ? 0 : max(0, 5 - $recipeCount);

        return Inertia::render('kitchen/chat', [
            'tags' => $tags,
            'freeGenerations' => $freeGenerations,
        ]);

        // return Inertia::render('kitchen/input', [
        //     // 'preferences' => PreferencesData::fromArray($use ->preferences),
        //     // 'userCredits' => $user->credits,
        //     'recipeAttributes' => config('recipe'),
        // ]);
    })->name('kitchen');

    Route::post('cookbook/recipe/store', [RecipeV2Controller::class, 'store'])->name('recipe-v2.store');

    // Route::get('kitchen/builder', function () {
    //     $user = Auth::user();
    //     if (is_null($user->builder)) {
    //         return redirect()->route('kitchen');
    //     }
    //     return Inertia::render('kitchen/builder', [
    //         'preferences' => fn () => PreferencesData::fromArray(Auth::user()->preferences),
    //     ]);
    // })->name('kitchen.builder');

    // Route::post('kitchen/builder/initialize', KitchenBuilderController::class)->name('kitchen.builder.initialize');

    // Route::get('menu', function () {
    //     /** @var User $user */
    //     $user = Auth::user();
    //     return Inertia::render('menu', [
    //         'preferences' => PreferencesData::fromArray($user->preferences),
    //     ]);
    // })->name('menu');

    Route::get('plans', function () {
        /** @var User $user */
        $user = Auth::user();

        $generationsThisCycle = $user->generationsThisCycle();
        $currentPlanCredits = $user->currentPlanCredits();
        $currentCycle = $user->currentCycle();
        $currentPrice = $user->currentPrice();
        $cancelAtPeriodEnd = $user->currentPlan()?->cancel_at_period_end;

        $plans = config('plans.'.env('APP_ENV').'.tiers');

        return Inertia::render('plans', [
            'plans' => $plans,
            'generationsThisCycle' => $generationsThisCycle,
            'currentPlanCredits' => $currentPlanCredits,
            'currentCycle' => $currentCycle,
            'currentPrice' => $currentPrice,
            'cancelAtPeriodEnd' => $cancelAtPeriodEnd,
        ]);
    })->name('plans');

    Route::get('cookbook', function () {
        /** @var User $user */
        $user = Auth::user();
        $allRecipes = $user->recipes()->get();
        $recipesV2 = $user->recipesV2()->get();
        $userSavedRecipeSlugs = $user->recipes()->wherePivot('saved', true)->pluck('slug')->toArray();
        $userSavedRecipeUuids = $user->recipesV2()->where('is_saved', true)->pluck('uuid')->toArray();

        return Inertia::render('cookbook', [
            'allRecipes' => [], // fn () => RecipeData::collect($allRecipes),
            'recipesV2' => fn () => RecipeV2Data::collect($recipesV2),
            'userSavedRecipeSlugs' => [], // $userSavedRecipeSlugs,
            'userSavedRecipeUuids' => $userSavedRecipeUuids,
        ]);
    })->name('cookbook');
});

// Cookbook recipe route - accessible without auth if shareable
Route::get('cookbook/{recipe}', [RecipeV2Controller::class, 'create'])->name('cookbook.recipe');

// Recipe routes
Route::resource('recipes', RecipeController::class);
Route::get('/recipes/{recipe}/instructions/{instruction}', [RecipeController::class, 'instruction'])->name('recipes.instruction');
Route::post('/recipes/{recipe}/toggle-save', [RecipeController::class, 'toggleSave'])->name('recipes.toggle-save')->middleware('auth');

// RecipeV2 routes
Route::prefix('recipe-v2')->middleware('auth')->group(function () {
    Route::resource('/', RecipeV2Controller::class)->parameters(['' => 'recipe']);
    Route::post('/{recipe}/toggle-save', [RecipeV2Controller::class, 'toggleSave'])->name('recipe-v2.toggle-save');
    Route::post('/{recipe}/toggle-draft', [RecipeV2Controller::class, 'toggleDraft'])->name('recipe-v2.toggle-draft');
    Route::post('/{recipe}/toggle-shareable', [RecipeV2Controller::class, 'toggleShareable'])->name('recipe-v2.toggle-shareable');
    Route::post('/{recipe}/generate-image', [RecipeV2Controller::class, 'generateImage'])->name('recipe-v2.generate-image');
    Route::post('/submit', [RecipeV2Controller::class, 'submit'])->name('recipe-v2.submit');
    Route::post('/generate-recipe', [RecipeV2Controller::class, 'generateRecipe'])->name('recipe-v2.generate-recipe');
});

// Cashier [https://laravel.com/docs/12.x/billing#quickstart-selling-products] -> for quantity products
Route::get('/checkout', [CheckoutController::class, 'checkout'])->name('checkout');
Route::get('/checkout/swap', [CheckoutController::class, 'swap'])->name('checkout.swap');
Route::get('/checkout/success', [CheckoutController::class, 'success'])->name('checkout-success');
Route::get('/checkout/cancel', [CheckoutController::class, 'cancel'])->name('checkout-cancel');
Route::post('/checkout/cancel-subscription', [CheckoutController::class, 'cancelSubscription'])->name('checkout.cancel-subscription');

// Socialite [https://laravel.com/docs/12.x/socialite#routing]
// Other providers: https://socialiteproviders.com/
// Route::get('/auth/redirect', function () {
//     return Socialite::driver('github')->redirect();
// });

Route::get('/auth/callback', function () {
    // replace socialite with driver
    $socialiteUser = Socialite::driver('github')->user();

    $user = User::updateOrCreate([
        'socialite_id' => $socialiteUser->id,
    ], [
        'name' => $socialiteUser->name,
        'email' => $socialiteUser->email,
        'token' => $socialiteUser->token,
        'refresh_token' => $socialiteUser->refreshToken,
        'expires_in' => $socialiteUser->expiresIn,
        // 'avatar' => $socialiteUser->getAvatar(),
    ]);

    Auth::login($user);

    return redirect('/dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
