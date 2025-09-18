<?php

namespace App\Data;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class NutritionData extends Data
{
    public function __construct(
        public int $calories,
        public int $protein,
        public int $carbs,
        public int $fat,
    ) {}
}
