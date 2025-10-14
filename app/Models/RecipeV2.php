<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RecipeV2 extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'recipe_v2s';

    public $timestamps = true;

    protected $fillable = [
        'uuid',
        'user_id',
        'title',
        'subtitle',
        'description',
        'servings',
        'cook_time',
        'attributes',
        'calories',
        'protein',
        'carbs',
        'fat',
        'image_url',
        'ingredients',
        'equipment',
        'instructions',
        'is_draft',
        'is_saved',
        'shareable',
    ];

    protected function casts(): array
    {
        return [
            'attributes' => 'array',
            'ingredients' => 'array',
            'equipment' => 'array',
            'instructions' => 'array',
            'protein' => 'decimal:2',
            'carbs' => 'decimal:2',
            'fat' => 'decimal:2',
            'servings' => 'integer',
            'cook_time' => 'integer',
            'calories' => 'integer',
            'is_draft' => 'boolean',
            'is_saved' => 'boolean',
            'shareable' => 'boolean',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the route key for the model.
     */
    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    /**
     * Get the columns that should receive a unique identifier.
     *
     * @return array<int, string>
     */
    public function uniqueIds(): array
    {
        return ['uuid'];
    }
}
