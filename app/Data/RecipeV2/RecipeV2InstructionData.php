<?php

namespace App\Data\RecipeV2;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class RecipeV2InstructionData extends Data
{
    public function __construct(
        public string $description,
        public ?string $image_url = null,
        public ?string $image_description = null,
        /** @var array<RecipeV2SubStepData> */
        #[DataCollectionOf(RecipeV2SubStepData::class)]
        public array $substeps = [],
    ) {}
}
