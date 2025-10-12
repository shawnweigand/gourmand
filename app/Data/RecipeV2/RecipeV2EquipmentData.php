<?php

namespace App\Data\RecipeV2;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class RecipeV2EquipmentData extends Data
{
    public function __construct(
        public string $name,
        public ?string $label = null,
    ) {}
}
