<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;

class UserRecipe extends Pivot
{
    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'user_recipe';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'recipe_id',
        'unlocked',
        'expiration',
        'saved',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected function casts(): array
    {
        return [
            'unlocked' => 'boolean',
            'expiration' => 'datetime',
            'saved' => 'boolean',
        ];
    }

    /**
     * Get the user that owns the pivot.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the recipe that owns the pivot.
     */
    public function recipe()
    {
        return $this->belongsTo(Recipe::class);
    }
}
