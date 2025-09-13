<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class IngredientData extends Data
{
    public function __construct(
        public int $spoonacular_id,
        public string $image,
        public string $title,
        public string $aisle,
    ) {}
}
