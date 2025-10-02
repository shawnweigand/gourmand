<?php

namespace App\Data\RecipeV2;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class RecipeV2SubStepData extends Data
{
    public function __construct(
        public string $description,
    ) {}
}
