<?php

namespace App\Data\RecipeV2;

use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class AttributeData extends Data
{
    public function __construct(
        public string $label,
        public string $emoji,
    ) {}
}

#[TypeScript]
class RecipeV2AttributesData extends Data
{
    public function __construct(
        /** @var array<string, AttributeData>|null */
        public ?array $diet,
        /** @var array<string, AttributeData>|null */
        public ?array $allergy,
        /** @var array<string, AttributeData>|null */
        public ?array $cuisine,
        /** @var array<string, AttributeData>|null */
        public ?array $type,
        /** @var array<string, AttributeData>|null */
        public ?array $spice_level,
    ) {}

    /**
     * Create RecipeV2AttributesData with values from recipe config.
     */
    public static function fromConfig(array $attributes = []): self
    {
        $config = config('recipe');
        
        return new self(
            diet: self::getAttributeValues($config['diet'], $attributes['diet'] ?? null),
            allergy: self::getAttributeValues($config['allergy'], $attributes['allergy'] ?? null),
            cuisine: self::getAttributeValues($config['cuisine'], $attributes['cuisine'] ?? null),
            type: self::getAttributeValues($config['type'], $attributes['type'] ?? null),
            spice_level: self::getAttributeValues($config['spice_level'], $attributes['spice_level'] ?? null),
        );
    }

    /**
     * Get attribute values from config, handling both string and array inputs.
     */
    private static function getAttributeValues(array $configValues, mixed $attributeValue): ?array
    {
        if (!$attributeValue) {
            return null;
        }

        // Handle single string value
        if (is_string($attributeValue)) {
            return isset($configValues[$attributeValue]) 
                ? [$attributeValue => new AttributeData(
                    label: $configValues[$attributeValue]['label'],
                    emoji: $configValues[$attributeValue]['emoji']
                )] 
                : null;
        }

        // Handle array of strings
        if (is_array($attributeValue)) {
            $result = [];
            foreach ($attributeValue as $key) {
                if (isset($configValues[$key])) {
                    $result[$key] = new AttributeData(
                        label: $configValues[$key]['label'],
                        emoji: $configValues[$key]['emoji']
                    );
                }
            }
            return $result;
        }

        return null;
    }
}
