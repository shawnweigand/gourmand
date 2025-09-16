<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class EquipmentData extends Data
{
    public function __construct(
        public string $name,
        public string $image,
    ) {}
}
