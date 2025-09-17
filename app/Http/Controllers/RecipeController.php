<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class RecipeController extends Controller
{
    /**
     * Display the specified resource.
     */
    public function show(string $id): \Inertia\Response
    {
        // For now, we'll use hardcoded data from the flip-reveal-demo component
        // In the future, this will fetch from the database
        $recipeData = $this->getHardcodedRecipeData($id);

        return Inertia::render('recipes/show', [
            'recipe' => $recipeData,
            'userCredits' => auth()->check() ? auth()->user()->credits : 10
        ]);
    }

    /**
     * Display a specific instruction for a recipe.
     */
    public function instruction(string $recipe, string $instruction): \Inertia\Response
    {
        $recipeData = $this->getHardcodedRecipeData($recipe);

        // Find the specific instruction
        $instructionData = collect($recipeData['instructions'])->firstWhere('uuid', $instruction);

        if (!$instructionData) {
            abort(404, 'Instruction not found');
        }

        // Get all instructions for navigation
        $allInstructions = $recipeData['instructions'];
        $currentIndex = collect($allInstructions)->search(function ($item) use ($instruction) {
            return $item['uuid'] === $instruction;
        });

        return Inertia::render('recipes/instruction', [
            'recipe' => $recipeData,
            'instruction' => $instructionData,
            'allInstructions' => $allInstructions,
            'currentIndex' => $currentIndex,
            'totalSteps' => count($allInstructions)
        ]);
    }

    /**
     * Get hardcoded recipe data based on ID
     */
    private function getHardcodedRecipeData(string $id): array
    {
        // Sample ingredients data with quantities
        $sampleIngredients = [
            ['id' => 1, 'name' => 'Ground Pork', 'image' => 'https://images.unsplash.com/photo-1544025162-d76694265947?w=150&h=150&fit=crop&crop=face', 'quantity' => '10 oz'],
            ['id' => 2, 'name' => 'Cannellini Beans', 'image' => 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=150&h=150&fit=crop&crop=face', 'quantity' => '1 can'],
            ['id' => 3, 'name' => 'Kale', 'image' => 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face', 'quantity' => '2 cups'],
            ['id' => 4, 'name' => 'Carrots', 'image' => 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=150&h=150&fit=crop&crop=face', 'quantity' => '2 medium'],
            ['id' => 5, 'name' => 'Lemon', 'image' => 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face', 'quantity' => '1/2'],
            ['id' => 6, 'name' => 'Onion', 'image' => 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=150&h=150&fit=crop&crop=face', 'quantity' => '1 medium'],
            ['id' => 7, 'name' => 'Garlic', 'image' => 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=150&h=150&fit=crop&crop=face', 'quantity' => '2 cloves'],
            ['id' => 8, 'name' => 'Tomatoes', 'image' => 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=150&h=150&fit=crop&crop=face', 'quantity' => '1 can'],
        ];

        // Sample equipment data
        $sampleEquipment = [
            ['id' => 1, 'name' => 'Large Pot', 'image' => 'https://spoonacular.com/cdn/equipment_100x100/pot.jpg'],
            ['id' => 2, 'name' => 'Cutting Board', 'image' => 'https://spoonacular.com/cdn/equipment_100x100/cutting-board.jpg'],
            ['id' => 3, 'name' => 'Chef\'s Knife', 'image' => 'https://spoonacular.com/cdn/equipment_100x100/chefs-knife.jpg'],
            ['id' => 5, 'name' => 'Measuring Cups', 'image' => 'https://spoonacular.com/cdn/equipment_100x100/measuring-cup.jpg'],
            ['id' => 6, 'name' => 'Strainer', 'image' => 'https://spoonacular.com/cdn/equipment_100x100/colander.jpg'],
        ];

        return [
            'id' => $id,
            'slug' => 'one-pot-pork-cannellini-kale-soup',
            'title' => 'One-Pot Pork Cannellini Kale Soup',
            'subtitle' => 'with Carrot & Lemon',
            'description' => "No matter the weather, it's tough not to crave a big bowl of soup (i.e. the culinary equivalent of a bear hug). Tonight's soup is chock-full of goodness—that is to say, spiced ground pork, chunks of carrots, smooth cannellini beans, and tender curly kale. Bust out your literal or metaphoric blanket, and get ready to wrap yourself in this meal that's as satisfying as it is delicious.",
            'image' => '/images/recipes/One-Pot Pork Cannellini Kale Soup.webp',
            'alt' => 'One-Pot Pork Cannellini Kale Soup',
            'cookingTime' => 35,
            'calories' => 485,
            'servings' => 2,
            'dietCount' => 3,
            'isPopular' => true,
            'dietIds' => ['vegan', 'vegetarian', 'keto'],
            'allergens' => ['Dairy', 'Gluten', 'Soy'],
            'nutrition' => [
                'calories' => 485,
                'protein' => 32,
                'carbs' => 45,
                'fat' => 18,
            ],
            'ingredients' => $sampleIngredients,
            'equipment' => $sampleEquipment,
            'instructions' => [
                [
                    'uuid' => '550e8400-e29b-41d4-a716-446655440001',
                    'order' => 1,
                    'step' => 'Prep & Brown Meat',
                    'subSteps' => [
                        ['order' => 1, 'step' => 'Heat oil in a large pot over medium-high heat.'],
                        ['order' => 2, 'step' => 'Add ground pork and break it up with a wooden spoon.'],
                        ['order' => 3, 'step' => 'Cook until browned and no longer pink, about 5-7 minutes.'],
                    ]
                ],
                [
                    'uuid' => '550e8400-e29b-41d4-a716-446655440002',
                    'order' => 2,
                    'step' => 'Sauté Vegetables',
                    'subSteps' => [
                        ['order' => 1, 'step' => 'Add diced onion and cook for 2-3 minutes until translucent.'],
                        ['order' => 2, 'step' => 'Add diced carrots and continue cooking for 3-4 minutes.'],
                    ]
                ],
                [
                    'uuid' => '550e8400-e29b-41d4-a716-446655440003',
                    'order' => 3,
                    'step' => 'Add Aromatics',
                    'subSteps' => [
                        ['order' => 1, 'step' => 'Stir in minced garlic and cook for 1 minute until fragrant.'],
                    ]
                ],
                [
                    'uuid' => '550e8400-e29b-41d4-a716-446655440004',
                    'order' => 4,
                    'step' => 'Build the Soup',
                    'subSteps' => [
                        ['order' => 1, 'step' => 'Add drained and rinsed cannellini beans.'],
                        ['order' => 2, 'step' => 'Add diced tomatoes with their juices.'],
                        ['order' => 3, 'step' => 'Pour in chicken broth and stir to combine.'],
                        ['order' => 4, 'step' => 'Bring mixture to a rolling boil.'],
                    ]
                ],
                [
                    'uuid' => '550e8400-e29b-41d4-a716-446655440005',
                    'order' => 5,
                    'step' => 'Simmer',
                    'subSteps' => [
                        ['order' => 1, 'step' => 'Reduce heat to medium-low.'],
                        ['order' => 2, 'step' => 'Cover and simmer for 15 minutes, stirring occasionally.'],
                    ]
                ],
                [
                    'uuid' => '550e8400-e29b-41d4-a716-446655440006',
                    'order' => 6,
                    'step' => 'Finish & Serve',
                    'subSteps' => [
                        ['order' => 1, 'step' => 'Add chopped kale and cook until wilted, about 3-4 minutes.'],
                        ['order' => 2, 'step' => 'Season with salt, pepper, and lemon juice to taste.'],
                        ['order' => 3, 'step' => 'Serve hot with crusty bread if desired.'],
                    ]
                ]
            ]
        ];
    }
}
