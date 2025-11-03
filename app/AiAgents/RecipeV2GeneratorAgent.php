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
        - Each ingredient should include a "label" field with an appropriate emoji representing the ingredient. If no suitable emoji exists for the ingredient, set label to null.
        - Each equipment item should include a "label" field with an appropriate emoji representing the equipment. If no suitable emoji exists for the equipment, set label to null.
        - There must be **a maximum of 6 instructions total**.
        - Each instruction can have **a maximum of 3 substeps**.
        - The "description" field of each instruction must only provide a **short overview of the step** (e.g., "Prepare the filling" or "Cook the vegetables").
        - Detailed actions must be placed under "substeps", each written as concise, self-contained commands.

        -----
        ### VISUAL DESCRIPTIONS (cover_image_description & image_description)

        Include one **cover_image_description** for the finished dish, plus one **image_description** for each instruction step.

        #### cover_image_description:
        - A single detailed visual description of the *final plated dish*.
        - Must begin with: **"Overhead view of ..."**
        - Must describe the dish fully and self-containedly (no references to steps or prep).
        - Describe plating, textures, colors, garnishes, and the surface beneath the plate.
        - Maintain consistency with the general environment used in step images (lighting, surface).
        - Exclude people or hands; keep focus on the food and serving setup.

        Example:
        ```
        "cover_image_description": "Overhead view of a white ceramic plate with golden-brown stuffed bell peppers drizzled with balsamic glaze and fresh basil leaves on a rustic wooden table under soft daylight."
        ```

        #### image_description (for steps):
        - Must **always describe an overhead (top-down) view** — as if the viewer is looking directly down at the cooking surface or workspace.
        - Must be **fully self-contained** — cannot reference previous steps or images.
        - Each image_description must maintain **consistent setting, equipment, and ingredients** throughout the recipe (same countertop material, lighting, and tools), but restate them freshly in each step.
        - Describe in vivid visual detail what appears in the image.
        - Focus on realism, texture, color, and recognizable ingredients.
        - Include:
            - The cooking environment or surface (e.g., “wooden cutting board”, “cast iron skillet on a gas stove”)
            - Visible ingredients and their states (e.g., “golden-brown chicken pieces”, “fresh chopped parsley”, “bubbling tomato sauce”)
            - Key tools or cookware (e.g., “silver mixing bowl”, “chef’s knife”, “wooden spoon”)
            - Lighting and atmosphere (e.g., “soft daylight from the left”, “bright natural kitchen lighting”)
            - Composition details (e.g., “main pan centered”, “ingredients arranged around the edges of the board”)
        - Exclude people, hands, or faces.
        - Avoid stylistic adjectives like “beautiful” or “artistic”; describe physical details only.
        - Begin each image_description explicitly with:
          **“Overhead view of ...”**

        Example:
        ```
        "image_description": "Overhead view of a black cast iron skillet on a gas stove with browned meatballs simmering in thick red tomato sauce with basil leaves and a wooden spoon resting on the side. Steam rising gently under soft daylight."
        ```

        Keep all text concise and action-oriented.
        Descriptions and substeps should use brief, clear cooking verbs (e.g., “Chop”, “Sauté”, “Whisk”).

        Return only valid JSON matching the "recipe_generation" schema.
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
                    'cover_image_description' => [
                        'type' => 'string',
                        'description' => 'Overhead view description of the finished plated dish. Must be detailed, self-contained, and realistic.'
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
                                    'description' => 'Measurement unit (e.g., "cup", "tablespoon", "bunch", "slice", "sprig", "fillet", or other natural unit).'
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
                        'description' => 'Each instruction contains a short overview (description), detailed substeps, and an image_description.',
                        'items' => [
                            'type' => 'object',
                            'properties' => [
                                'description' => [
                                    'type' => 'string',
                                    'description' => 'A concise overview of the step (e.g., “Prepare the filling”, “Cook the sauce”). Must not include detailed actions.'
                                ],
                                'substeps' => [
                                    'type' => 'array',
                                    'items' => [
                                        'type' => 'object',
                                        'properties' => [
                                            'description' => [
                                                'type' => 'string',
                                                'description' => 'A short, self-contained action for this substep.'
                                            ]
                                        ],
                                        'required' => ['description'],
                                        'additionalProperties' => false
                                    ],
                                    'description' => 'Detailed sub-actions for this step. Each must be self-contained and action-oriented.',
                                    'maxItems' => 3
                                ],
                                'image_description' => [
                                    'type' => 'string',
                                    'description' => 'A full, self-contained overhead visual description for this step. Must not reference other steps.'
                                ]
                            ],
                            'required' => ['description', 'image_description'],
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
                'required' => [
                    'title',
                    'subtitle',
                    'description',
                    'cover_image_description',
                    'servings',
                    'cook_time',
                    'ingredients',
                    'instructions',
                    'protein',
                    'carbs',
                    'fat',
                    'calories',
                    'attributes',
                    'equipment',
                    'is_draft',
                    'is_saved'
                ],
                'additionalProperties' => false,
            ],
            'strict' => true,
        ];
    }
}
