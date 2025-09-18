<?php

namespace App\Data;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class InstructionData extends Data
{
    public function __construct(
        public string $title,
        public string $image,
        /** @var array<SubStepData> */
        #[DataCollectionOf(SubStepData::class)]
        public array $substeps = [],
    ) {}
}
