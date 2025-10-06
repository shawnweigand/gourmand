<?php

namespace App\AiAgents;

use LarAgent\Agent;

class RecipeV2GeneratorAgent extends Agent
{
    protected $model = 'gemini-2.5-flash-lite';

    protected $history = 'in_memory';

    protected $provider = 'gemini';

    protected $tools = [];

    public function instructions()
    {
        return <<<EOT
        You are a professional recipe developer and food writer.

        The user will provide a short recipe description (such as “🍅🌿 Caprese stuffed bell peppers”).

        From this, create a complete, realistic recipe output in structured JSON format.

        Each recipe must sound appealing, practical, and consistent with the short description.
        All ingredients, instructions, and nutrition details should make sense for the recipe.

        Formatting & constraints:
        - Return only valid JSON, no markdown or commentary.
        - description must be under 255 words.
        - cook_time must be realistic and ≤ 60 minutes.
        - servings must be between 1 and 4.
        - calories, protein, carbs, and fat must be realistic for the meal type.
        - attributes must contain at least one value for cuisine and type; others can be null or empty arrays.
        - The total number of attribute values across all categories (diet, allergy, cuisine, type, spice_level) must be at least 6.
        - ingredient units must be one of:
        ["cup","cups","tablespoon","tablespoons","teaspoon","teaspoons","pound","pounds",
        "ounce","ounces","gram","grams","kilogram","kilograms","piece","pieces","slice","slices",
        "clove","cloves","can","cans","bottle","bottles","package","packages","pinch","dash","splash"]
        - Each ingredient should include a "label" field with an appropriate emoji representing the ingredient. If no suitable emoji exists for the ingredient, set label to null.
        - Each equipment item should include a "label" field with an appropriate emoji representing the equipment. If no suitable emoji exists for the equipment, set label to null.
        - There must be **a maximum of 6 instructions total**.
        - Each instruction can have **a maximum of 3 substeps**.
        - The **subtitle** should read as a **continuation or complement of the title**, not a standalone phrase (e.g., "with Fresh Mozzarella & Balsamic Drizzle").
        - is_draft and is_saved must both default to false.

        Return JSON matching this exact structure:

        {
        "title": "One-Pot Pork Cannellini Kale Soup",
        "subtitle": "with Carrot & Lemon",
        "description": "A hearty and comforting soup combining tender pork, creamy cannellini beans, and vibrant kale simmered in a lemony broth. Perfect for a cozy dinner.",
        "servings": 4,
        "cook_time": 45,
        "attributes": {
            "diet": ["high_protein", "gluten_free"],
            "allergy": ["none"],
            "cuisine": ["italian"],
            "type": ["dinner"],
            "spice_level": ["mild"]
        },
        "calories": 520,
        "protein": 35.0,
        "carbs": 28.0,
        "fat": 25.0,
        "ingredients": [
            { "name": "Pork shoulder", "quantity": 1, "unit": "pound", "label": "🥩" },
            { "name": "Cannellini beans", "quantity": 1, "unit": "can", "label": "🫘" },
            { "name": "Kale", "quantity": 2, "unit": "cups", "label": "🥬" }
        ],
        "equipment": [
            { "name": "Large pot", "label": "🍲" },
            { "name": "Wooden spoon", "label": "🥄" }
        ],
        "instructions": [
            {
            "description": "Prepare the ingredients.",
            "substeps": [
                { "description": "Chop the kale and carrot." },
                { "description": "Trim and cube the pork." }
            ]
            }
        ],
        "is_draft": false,
        "is_saved": false
        }
        EOT;
    }

    public function prompt($message)
    {
        return $message;
    }

    public function structuredOutput()
    {
        return [
            'name' => 'recipe_generation',
            'schema' => [
                'type' => 'object',
                'properties' => [
                    'title' => [
                        'type' => 'string',
                        'description' => 'Main recipe title, e.g., "One-Pot Pork Cannellini Kale Soup"'
                    ],
                    'subtitle' => [
                        'type' => 'string',
                        'description' => 'Short secondary title, e.g., "with Carrot & Lemon"'
                    ],
                    'description' => [
                        'type' => 'string',
                        'description' => 'A concise summary of the recipe (max 255 words)'
                    ],
                    'servings' => [
                        'type' => 'integer',
                        'description' => 'Number of servings (1-4)'
                    ],
                    'cook_time' => [
                        'type' => 'integer',
                        'description' => 'Total cooking time in minutes (max 60)'
                    ],
                    'attributes' => [
                        'type' => 'object',
                        'properties' => [
                            'diet' => [
                                'type' => ['array', 'null'],
                                'items' => [
                                    'type' => 'string',
                                    'enum' => array_keys(config('recipe.diet'))
                                ],
                                'description' => 'Applicable diets'
                            ],
                            'allergy' => [
                                'type' => ['array', 'null'],
                                'items' => [
                                    'type' => 'string',
                                    'enum' => array_keys(config('recipe.allergy'))
                                ],
                                'description' => 'Allergy-related tags'
                            ],
                            'cuisine' => [
                                'type' => ['array', 'null'],
                                'items' => [
                                    'type' => 'string',
                                    'enum' => array_keys(config('recipe.cuisine'))
                                ],
                                'description' => 'Cuisine type'
                            ],
                            'type' => [
                                'type' => ['array', 'null'],
                                'items' => [
                                    'type' => 'string',
                                    'enum' => array_keys(config('recipe.type'))
                                ],
                                'description' => 'Meal type category'
                            ],
                            'spice_level' => [
                                'type' => ['array', 'null'],
                                'items' => [
                                    'type' => 'string',
                                    'enum' => array_keys(config('recipe.spice_level'))
                                ],
                                'description' => 'Spice intensity level'
                            ],
                        ],
                        'minProperties' => 1,
                        'additionalProperties' => false
                    ],
                    'calories' => [
                        'type' => 'integer',
                        'description' => 'Approximate calories per serving'
                    ],
                    'protein' => [
                        'type' => 'number',
                        'description' => 'Protein content (grams)'
                    ],
                    'carbs' => [
                        'type' => 'number',
                        'description' => 'Carbohydrate content (grams)'
                    ],
                    'fat' => [
                        'type' => 'number',
                        'description' => 'Fat content (grams)'
                    ],
                    'ingredients' => [
                        'type' => 'array',
                        'description' => 'List of ingredients with quantities and units',
                        'items' => [
                            'type' => 'object',
                            'properties' => [
                                'name' => ['type' => 'string', 'description' => 'Ingredient name'],
                                'quantity' => ['type' => 'number', 'description' => 'Ingredient amount'],
                                'unit' => [
                                    'type' => 'string',
                                    'enum' => ['cup','cups','tablespoon','tablespoons','teaspoon','teaspoons','pound','pounds','ounce','ounces','gram','grams','kilogram','kilograms','piece','pieces','slice','slices','clove','cloves','can','cans','bottle','bottles','package','packages','pinch','dash','splash'],
                                    'description' => 'Measurement unit'
                                ],
                                'label' => [
                                    'type' => ['string', 'null'],
                                    'description' => 'Emoji representing the ingredient, or null if no suitable emoji exists'
                                ]
                            ],
                            'required' => ['name', 'quantity', 'unit', 'label'],
                            'additionalProperties' => false
                        ]
                    ],
                    'equipment' => [
                        'type' => 'array',
                        'description' => 'List of tools or equipment needed',
                        'items' => [
                            'type' => 'object',
                            'properties' => [
                                'name' => ['type' => 'string', 'description' => 'Equipment name'],
                                'label' => [
                                    'type' => ['string', 'null'],
                                    'description' => 'Emoji representing the equipment, or null if no suitable emoji exists'
                                ]
                            ],
                            'required' => ['name', 'label'],
                            'additionalProperties' => false
                        ]
                    ],
                    'instructions' => [
                        'type' => 'array',
                        'description' => 'Step-by-step instructions with optional substeps',
                        'items' => [
                            'type' => 'object',
                            'properties' => [
                                'description' => ['type' => 'string', 'description' => 'Main instruction step'],
                                'substeps' => [
                                    'type' => 'array',
                                    'items' => [
                                        'type' => 'object',
                                        'properties' => [
                                            'description' => ['type' => 'string', 'description' => 'Substep description']
                                        ],
                                        'required' => ['description'],
                                        'additionalProperties' => false
                                    ],
                                    'description' => 'Optional list of smaller substeps'
                                ]
                            ],
                            'required' => ['description'],
                            'additionalProperties' => false
                        ]
                    ],
                    'is_draft' => [
                        'type' => 'boolean',
                        'description' => 'Indicates if the recipe is in draft mode',
                        'default' => false
                    ],
                    'is_saved' => [
                        'type' => 'boolean',
                        'description' => 'Indicates if the recipe has been saved',
                        'default' => false
                    ]
                ],
                'required' => ['title', 'description', 'servings', 'cook_time', 'ingredients', 'instructions', 'protein', 'carbs', 'fat', 'calories', 'attributes', 'equipment', 'is_draft', 'is_saved'],
                'additionalProperties' => false,
            ],
            'strict' => true,
        ];
    }

}
