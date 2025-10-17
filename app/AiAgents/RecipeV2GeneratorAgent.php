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
        - Each instruction and its substeps must be fully self-contained and **explicitly restate the current state and contents of any items created in previous steps**:
            - Never use vague references like “prepared slices,” “the mixture,” “the assembled item,” or “the filling” without specifying **what is on or in them**.
            - Always describe the **actual ingredients and their current state** (e.g., sautéed, seared, chopped, raw, layered) that exist at this point in the recipe.
            - Substeps must include enough detail for **visualization or image generation**, including distinctive or visible ingredients.
            - Examples:
                ❌ “Arrange two slices of prosciutto on each of the prepared bread slices.”
                ✅ “Arrange two slices of prosciutto on top of the sourdough bread slices already spread with fig jam and layered with fresh mozzarella cheese.”
                ❌ “Return the beef to the skillet and simmer.”
                ✅ “Return the seared beef cubes to the skillet containing sautéed yellow onions and golden brown cremini mushrooms with the simmered beef broth, Worcestershire sauce, and dried thyme.”
            - Apply this strictly to every step and substep — **even if the ingredients were prepared in previous steps**.
            - Repeat descriptive ingredient names in later substeps if referenced again (e.g., “the seared beef cubes” instead of “the beef”).
            - Prefer to mention one or two distinctive or visible ingredients rather than listing every component, unless needed for clarity.
        - Each instruction must begin with a short, high-level summary sentence (5-10 words) that describes the main cooking action or outcome of that step.
            - This summary becomes the instruction's “title” (e.g., “Simmer the marinara sauce with the meatballs.”).
            - It should describe **what is being done overall**, not repeat detailed actions.
            - Example:
                ❌ “Simmer the marinara sauce with the meatballs. Pour in crushed tomatoes...”
                ✅ Title: “Simmer the marinara sauce with the meatballs.”
                Substeps (self-contained and descriptive):
                    1. Add a 28-ounce can of crushed tomatoes and 2 tablespoons of tomato paste to the skillet containing sautéed onions and garlic, and stir in 1 teaspoon of dried oregano, creating a thick tomato sauce.
                    2. Return the browned pork and beef meatballs to the skillet of tomato sauce, ensuring they are fully coated with the sauce.
                    3. Reduce the heat to low, cover the skillet, and simmer the meatballs and sauce for at least 20 minutes, stirring occasionally, until the meatballs are cooked through and the sauce has thickened.
            - The substeps beneath it should contain the detailed, explicit actions and ingredients needed for the image generation model.
            - Titles must be concise and readable as a mini caption describing the overall stage of cooking.
        - Avoid vague or generic references to mixtures, batters, doughs, sauces, or assembled dishes by name only (e.g., “the mixture,” “the dough,” “the sauce,” “the salad,” “the filling”).
            - Always restate what those items consist of or what they are made from when they appear in a step.
            - Example:
                - ❌ “Form the mixture into balls.”
                - ✅ “Form the chickpea, parsley, and breadcrumb mixture into small balls.”
                - ❌ “Spread the sauce over the pasta.”
                - ✅ “Spread the tomato and basil sauce over the cooked spaghetti.”
                - ❌ “Pour dressing over the salad and serve.”
                - ✅ “Pour the cilantro-lime dressing over the salad of grilled corn, black beans, tomatoes, and lettuce, then serve.”
            - Apply this even if the ingredients were already mentioned in a previous step — every step must stand fully on its own.
            - Apply this strictly to every step and substep:
                - If a substep acts on a previously prepared mixture, sauce, filling, or assembled dish, explicitly restate what that mixture contains or looks like.
                - Describe the current state of all ingredients or items in that step (e.g., sautéed, browned, chopped, cooked, raw).
                - Include any distinctive, visible ingredients to help visualization.
                - Example improvements:
                    ❌ “Return the beef to the skillet and simmer.”
                    ✅ “Return the seared beef cubes to the skillet containing sautéed yellow onions and golden brown cremini mushrooms with the simmered beef broth, Worcestershire sauce, and dried thyme.”
                    ❌ “Pour dressing over the salad.”
                    ✅ “Pour the cilantro-lime dressing over the salad of chopped romaine, grilled corn, black beans, and diced tomatoes, then toss gently.”
            - Ensure every substep reads as a complete, standalone instruction that could be performed or visualized without reading other steps.
            - Repeat descriptive ingredient names in later substeps if referenced again (e.g., “the browned seared beef cubes” instead of “the beef”).
            - Prefer to mention one or two distinctive or visible ingredients rather than listing every component.
        - Each instruction must explicitly describe the state of the dish or workspace before and after the step, when relevant.
            - If adding or mixing, specify what is already in the pan, bowl, or pot (e.g., “Add chopped carrots to the skillet with the sautéed chicken and onions,” not “Add carrots to the skillet”).
            - If removing or transferring, specify what's being moved and where (e.g., “Transfer the roasted vegetables from the baking sheet to a serving bowl.”).
            - If something is cooking, specify what it's cooking in and its current state (“Simmer the tomato sauce with browned meatballs until thickened”).
        - The goal is for each step to describe a complete, standalone snapshot of the recipe's progress that could be illustrated visually without referencing any other step.
        - The **subtitle** should read as a **continuation or complement of the title**, not a standalone phrase (e.g., "with Fresh Mozzarella & Balsamic Drizzle").
        - is_draft and is_saved must both default to false.
        - Each instruction should include at least one or two substeps when appropriate.
        - Substeps should be short, simple, and focused actions (1 short sentence each).
        - When referring to an ingredient in later substeps of the same instruction, repeat its descriptive form (e.g., “the thinly sliced pork,” not “the pork”).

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
                        'description' => 'Each step must be self-contained and describe its actions and context without referring to other steps.',
                        'items' => [
                            'type' => 'object',
                            'properties' => [
                                'description' => [
                                    'type' => 'string',
                                    'description' => 'Main instruction step. Must be self-contained.'
                                ],
                                'substeps' => [
                                    'type' => 'array',
                                    'items' => [
                                        'type' => 'object',
                                        'properties' => [
                                            'description' => [
                                                'type' => 'string',
                                                'description' => 'Short, self-contained substep description.'
                                            ]
                                        ],
                                        'required' => ['description'],
                                        'additionalProperties' => false
                                    ]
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
