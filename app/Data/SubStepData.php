<?php

namespace App\Data;

use Spatie\LaravelData\Data;

class SubStepData extends Data
{
    public function __construct(
        public string $uuid,
        public string $text,
        public string $video,
        public string $audio,
    ) {}
}
