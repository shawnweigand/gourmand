<?php

namespace App\Data;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class EquipmentData extends Data
{
    public function __construct(
        public string $name,
        public string $image,
    ) {}
}
