<?php

namespace App\Data;

use Illuminate\Support\Str;
use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class InstructionData extends Data
{
    public function __construct(
        public string $uuid,
        public string $title,
        public string $image,
        /** @var array<SubStepData> */
        #[DataCollectionOf(SubStepData::class)]
        public array $substeps = [],
    ) {}

    public static function make(string $title, string $image, array $substeps = []): self
    {
        return new self(
            uuid: Str::uuid()->toString(),
            title: $title,
            image: $image,
            substeps: $substeps,
        );
    }
}
