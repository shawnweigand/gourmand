<?php

namespace App\Data;

use Spatie\LaravelData\Attributes\DataCollectionOf;
use Spatie\LaravelData\Data;

class InstructionData extends Data
{
    public function __construct(
        public int $order,
        public string $step,
        /** @var array<SubStepData> */
        #[DataCollectionOf(SubStepData::class)]
        public array $subSteps = [],
    ) {}
}
