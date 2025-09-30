<?php

use App\Data\PreferencesData;
use App\Data\RecipeData;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\EmailSubmissionController;
use App\Http\Controllers\KitchenBuilderController;
use App\Http\Controllers\RecipeController;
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
        $user = Auth::user();

        // if (!is_null($user->builder)) {
        //     return redirect()->route('kitchen.builder');
        // }
        return Inertia::render('kitchen', [
            // 'preferences' => PreferencesData::fromArray($user->preferences),
            'userCredits' => $user->credits,
        ]);
    })->name('kitchen');

    Route::get('kitchen/draft', function () {
        return Inertia::render('kitchen/draft');
    })->name('kitchen.draft');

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

    Route::get('credits', function () {
        return Inertia::render('credits');
    })->name('credits');

    Route::get('cookbook', function () {
        /** @var User $user */
        $user = Auth::user();
        $allRecipes = $user->recipes()->get();
        $userSavedRecipeSlugs = $user->recipes()->wherePivot('saved', true)->pluck('slug')->toArray();

        return Inertia::render('cookbook', [
            'allRecipes' => fn () => RecipeData::collect($allRecipes),
            'userSavedRecipeSlugs' => $userSavedRecipeSlugs,
        ]);
    })->name('cookbook');
});

// Recipe routes
Route::resource('recipes', RecipeController::class);
Route::get('/recipes/{recipe}/instructions/{instruction}', [RecipeController::class, 'instruction'])->name('recipes.instruction');
Route::post('/recipes/{recipe}/toggle-save', [RecipeController::class, 'toggleSave'])->name('recipes.toggle-save')->middleware('auth');

// Cashier [https://laravel.com/docs/12.x/billing#quickstart-selling-products] -> for quantity products
Route::get('/checkout', [CheckoutController::class, 'checkout'])->name('checkout');
Route::get('/checkout/success', [CheckoutController::class, 'success'])->name('checkout-success');
Route::get('/checkout/cancel', [CheckoutController::class, 'cancel'])->name('checkout-cancel');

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
