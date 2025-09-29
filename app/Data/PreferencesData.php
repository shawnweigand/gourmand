<?php

namespace App\Data;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class PreferencesData extends Data
{
    public function __construct(
        public ?array $diet = null,
        public ?array $allergies = null,
        public ?string $cuisine = null,
        public ?string $spice = null,
        public ?string $calorie = null,
        public ?string $time = null,
        public ?string $serving = null,
        public ?string $mealType = null,
    ) {}

    /**
     * Create PreferencesData from array.
     */
    public static function fromArray(?array $preferences): self
    {
        if (!$preferences) {
            return new self();
        }

        return new self(
            diet: $preferences['diet'] ?? null,
            allergies: $preferences['allergies'] ?? null,
            cuisine: $preferences['cuisine'] ?? null,
            spice: $preferences['spice'] ?? null,
            calorie: $preferences['calorie'] ?? null,
            time: $preferences['time'] ?? null,
            serving: $preferences['serving'] ?? null,
            mealType: $preferences['mealType'] ?? null,
        );
    }

    /**
     * Check if preferences are empty.
     */
    public function isEmpty(): bool
    {
        return empty($this->diet) &&
               empty($this->allergies) &&
               empty($this->cuisine) &&
               empty($this->spice) &&
               empty($this->calorie) &&
               empty($this->time) &&
               empty($this->serving) &&
               empty($this->mealType);
    }
}
