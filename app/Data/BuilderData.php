<?php

namespace App\Data;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class BuilderData extends Data
{
    public function __construct(
        public ?array $builder = null,
    ) {}

    /**
     * Create BuilderData from array.
     */
    public static function fromArray(?array $data): ?self
    {
        if ($data === null) {
            return null;
        }

        return new self(
            builder: $data['builder'] ?? null,
        );
    }
}
