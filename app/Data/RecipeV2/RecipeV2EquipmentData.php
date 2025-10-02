<?php

namespace App\Data\RecipeV2;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class RecipeV2EquipmentData extends Data
{
    public function __construct(
        public string $name,
        public ?string $label = null,
        public ?string $image_url = null,
    ) {}

    /**
     * Create RecipeV2EquipmentData with values from equipment config.
     */
    public static function fromConfig(string $name): self
    {
        $config = config('equipment');
        $equipmentData = null;
        
        // Find equipment by matching name with label
        foreach ($config as $key => $data) {
            if ($data['label'] === $name) {
                $equipmentData = $data;
                break;
            }
        }
        
        return new self(
            name: $name,
            label: $equipmentData['label'] ?? null,
            image_url: $equipmentData['image_url'] ?? null,
        );
    }
}
