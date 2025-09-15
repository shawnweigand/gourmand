<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class SubStepData extends Data
{
    public function __construct(
        public int $order,
        public string $step,
    ) {}
}
