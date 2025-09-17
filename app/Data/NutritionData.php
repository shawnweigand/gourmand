<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class NutritionData extends Data
{
    public function __construct(
        public int $calories,
        public int $protein,
        public int $carbs,
        public int $fat,
    ) {}
}
