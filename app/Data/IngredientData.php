<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class IngredientData extends Data
{
    public function __construct(
        public string $name,
        public string $image,
        public string $quantity,
        public string $unit,
    ) {}
}
