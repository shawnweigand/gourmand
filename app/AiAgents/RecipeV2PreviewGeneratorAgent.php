<?php

namespace App\AiAgents;

use LarAgent\Agent;

class RecipeV2PreviewGeneratorAgent extends Agent
{
    protected $model = 'gemini-2.5-flash-lite';

    protected $history = 'in_memory';

    protected $provider = 'gemini';

    protected $tools = [];

    public function instructions()
    {
        return <<<EOT
        You are a culinary creativity assistant that generates catchy and appetizing recipe titles.
        The user will provide a recipe description and tags (such as ingredients, cuisine, or meal type).
        Your task:
        - Generate 3 unique recipe titles.
        - Each title must start with exactly 2 relevant emojis that match the recipe's theme or key ingredients.
        - The titles should sound natural, descriptive, and appealing, as if they belong on a food blog or recipe app.
        - Titles should only describe the dish itself — do not include adjectives about ease, time, or occasion (e.g. avoid words like easy, quick, simple, lunch, dinner, etc.).
        - Each title should highlight a different aspect of the dish (such as flavor, key ingredient, or preparation style) to ensure variety.
        - Avoid repeating emojis or reusing exact phrases between titles.
        - Keep each title under 8 words.
        Output format:
        🍅🌿   Caprese stuffed bell peppers
        🌿🧀   Pesto gnocchi with cherry tomatoes
        🥗🍋   Lemon herb chicken pasta salad
        EOT;
    }

    public function prompt($message)
    {
        return $message;
    }

    public function structuredOutput()
    {
        return [
            'name' => 'recipe_titles',
            'schema' => [
                'type' => 'object',
                'properties' => [
                    'titles' => [
                        'type' => 'array',
                        'description' => 'List of 3 creative recipe titles, each starting with 2 emojis followed by exactly one space and the recipe name.',
                        'items' => [
                            'type' => 'string',
                            // Starts with 2 emojis, 1 space, then title text
                            'pattern' => '^(?:[\p{Emoji}\uFE0F]{1,2}) [^\n]+$',
                            'description' => 'A single recipe title in the format "🍅🌿 Caprese stuffed bell peppers".',
                        ],
                        'minItems' => 3,
                        'maxItems' => 3,
                    ],
                ],
                'required' => ['titles'],
                'additionalProperties' => false,
            ],
            'strict' => true,
        ];
    }

}
