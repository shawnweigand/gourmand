<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class InstructionData extends Data
{
    public function __construct(
        public int $order,
        public string $step,
    ) {}
}
