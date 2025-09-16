<?php

namespace Database\Seeders;

use App\Models\Recipe;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RecipeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $equipmentImages = [
            'pot' => 'https://spoonacular.com/cdn/equipment_100x100/pot.jpg',
            'name' => 'https://spoonacular.com/cdn/equipment_100x100/mixing-bowl.jpg',
            'frying-pan' => 'https://spoonacular.com/cdn/equipment_100x100/pan.jpg',
            'colander' => 'https://spoonacular.com/cdn/equipment_100x100/colander.jpg'
        ];

        $ingredientImages = [
            'tomato-sauce' => 'https://spoonacular.com/cdn/ingredients_100x100/tomato-sauce-or-pasta-sauce.jpg',
            'pork-sausage' => 'https://img.spoonacular.com/ingredients_100x100/raw-pork-sausage.png',
            'rigatoni' => 'https://img.spoonacular.com/ingredients_100x100/rigatoni.jpg',
            'ricotta' => 'https://img.spoonacular.com/ingredients_100x100/ricotta-cheese.jpg',
            'shallot' => 'https://img.spoonacular.com/ingredients_100x100/shallots.jpg',
            'sundried-tomato-pesto' => 'https://img.spoonacular.com/ingredients_100x100/sundried-tomato-pesto.png',
            'sour-cream' => 'https://img.spoonacular.com/ingredients_100x100/sour-cream.jpg',
            'parmesan' => 'https://img.spoonacular.com/ingredients_100x100/parmesan.jpg',
            'parsley' => 'https://img.spoonacular.com/ingredients_100x100/parsley.jpg',
            'red-pepper-flakes' => 'https://img.spoonacular.com/ingredients_100x100/red-pepper-flakes.jpg',
            'dried-herbs' => 'https://img.spoonacular.com/ingredients_100x100/dried-herbs.png',
        ];

        $recipes = [
            [
                'slug' => 'idiot-proof-sausage-and-sun-dried-tomato-pasta',
                'source_type' => 'Home Chef',
                'source_url' => 'https://www.homechef.com/meals/idiot-proof-sausage-and-sun-dried-tomato-pasta',
                'title' => 'Idiot-Proof Sausage and Sun-Dried Tomato Pasta',
                'subtitle' => 'with herbed ricotta and Parmesan',
                'ready_in_minutes' => 25,
                'calories' => 760,
                'servings' => 2,
                'description' => 'A hearty, protein-rich pasta dish featuring savory Italian pork sausage and a bold sun-dried tomato pesto sauce. Tossed with rigatoni and a touch of crème fraîche for creaminess, the pasta is finished with Parmesan and fresh parsley. A dollop of herbed ricotta adds a cool, creamy contrast, while a sprinkle of red pepper flakes brings mild heat. This Gordon Ramsay–inspired recipe balances rich flavors with simple steps, making it a comforting yet elevated meal in just 20-30 minutes.',
                'image' => 'https://asset.homechef.com/cdn-cgi/image/w=1700,f=auto,q=75/uploads/meal/plated/47162/GR_Culinary_SausageSundriedTomatoPasta_47162-08-01-25-125816.jpg',
                'equipment' => [
                    [
                        'name' => 'Medium Pot',
                        'image' => $equipmentImages['pot']
                    ],
                    [
                        'name' => 'Mixing Bowl',
                        'image' => $equipmentImages['mixing-bowl']
                    ],
                    [
                        'name' => 'Large Non-Stick Pan',
                        'image' => $equipmentImages['frying-pan']
                    ],
                    [
                        'name' => 'Colander/Strainer',
                        'image' => $equipmentImages['colander']
                    ]
                ],
                'ingredients' => [
                    [
                        'name' => 'Tomato Sauce',
                        'image' => $ingredientImages['tomato-sauce'],
                        'quantity' => '8',
                        'unit' => 'fl. oz.'
                    ],
                    [
                        'name' => 'Italian Pork Sausage',
                        'image' => $ingredientImages['pork-sausage'],
                        'quantity' => '8',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Rigatoni',
                        'image' => $ingredientImages['rigatoni'],
                        'quantity' => '5',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Part-Skim Ricotta Cheese',
                        'image' => $ingredientImages['ricotta'],
                        'quantity' => '2',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Shallot',
                        'image' => $ingredientImages['shallot'],
                        'quantity' => '1',
                        'unit' => 'medium'
                    ],
                    [
                        'name' => 'Sun-Dried Tomato Pesto',
                        'image' => $ingredientImages['sundried-tomato-pesto'],
                        'quantity' => '1',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Crème Fraîche',
                        'image' => $ingredientImages['sour-cream'],
                        'quantity' => '1',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Shredded Parmesan Cheese',
                        'image' => $ingredientImages['parmesan'],
                        'quantity' => '0.5',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Parsley',
                        'image' => $ingredientImages['parsley'],
                        'quantity' => '0.25',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Red Pepper Flakes',
                        'image' => $ingredientImages['red-pepper-flakes'],
                        'quantity' => '0.25',
                        'unit' => 'tsp.'
                    ],
                    [
                        'name' => 'Italian Seasoning Blend',
                        'image' => $ingredientImages['dried-herbs'],
                        'quantity' => '1',
                        'unit' => 'tsp.'
                    ]
                ],
                'diets' => ['vegetarian'],
                'allergens' => ['eggs', 'dairy', 'wheat'],
                'popular' => true,
                'intro_audio' => 'https://example.com/audio/chocolate-chip-cookies-intro.mp3',
                'instructions' => [
                    [
                        'title' => 'Mix Dry Ingredients',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440001',
                                'video' => 'https://example.com/video/mix-dry-ingredients.mp4',
                                'audio' => 'https://example.com/audio/mix-dry-ingredients.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Cream Butter and Sugars',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440002',
                                'video' => 'https://example.com/video/cream-butter.mp4',
                                'audio' => 'https://example.com/audio/cream-butter.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Add Eggs and Vanilla',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => []
                    ],
                    [
                        'title' => 'Fold in Chocolate Chips',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440003',
                                'video' => 'https://example.com/video/fold-chocolate-chips.mp4',
                                'audio' => 'https://example.com/audio/fold-chocolate-chips.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Bake and Cool',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => []
                    ]
                ]
            ],
            [
                'slug' => 'mediterranean-quinoa-bowl',
                'source_type' => 'book',
                'source_url' => 'https://example.com/mediterranean-quinoa-bowl',
                'title' => 'Mediterranean Quinoa Bowl',
                'subtitle' => 'Fresh, healthy, and packed with Mediterranean flavors',
                'ready_in_minutes' => 25,
                'calories' => 320,
                'servings' => 4,
                'description' => 'A nutritious and colorful quinoa bowl featuring fresh vegetables, herbs, and a tangy lemon dressing. Perfect for a light lunch or dinner.',
                'image' => 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=640&h=480&fit=crop',
                'equipment' => [
                    [
                        'name' => 'Medium Saucepan',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop'
                    ],
                    [
                        'name' => 'Cutting Board',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop'
                    ],
                    [
                        'name' => 'Chef Knife',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop'
                    ]
                ],
                'ingredients' => [
                    [
                        'name' => 'Quinoa',
                        'image' => 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&h=100&fit=crop',
                        'quantity' => '1',
                        'unit' => 'cup'
                    ],
                    [
                        'name' => 'Cherry Tomatoes',
                        'image' => 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=100&h=100&fit=crop',
                        'quantity' => '1',
                        'unit' => 'cup'
                    ],
                    [
                        'name' => 'Cucumber',
                        'image' => 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=100&h=100&fit=crop',
                        'quantity' => '1',
                        'unit' => 'medium'
                    ],
                    [
                        'name' => 'Red Onion',
                        'image' => 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=100&h=100&fit=crop',
                        'quantity' => '0.5',
                        'unit' => 'medium'
                    ],
                    [
                        'name' => 'Feta Cheese',
                        'image' => 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=100&h=100&fit=crop',
                        'quantity' => '0.5',
                        'unit' => 'cup'
                    ],
                    [
                        'name' => 'Kalamata Olives',
                        'image' => 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&h=100&fit=crop',
                        'quantity' => '0.25',
                        'unit' => 'cup'
                    ],
                    [
                        'name' => 'Fresh Basil',
                        'image' => 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&h=100&fit=crop',
                        'quantity' => '0.25',
                        'unit' => 'cup'
                    ]
                ],
                'diets' => ['vegetarian', 'gluten-free'],
                'allergens' => ['dairy'],
                'popular' => false,
                'intro_audio' => null,
                'instructions' => [
                    [
                        'title' => 'Cook the Quinoa',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440004',
                                'video' => 'https://example.com/video/cook-quinoa.mp4',
                                'audio' => 'https://example.com/audio/cook-quinoa.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Prepare Vegetables',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440005',
                                'video' => 'https://example.com/video/prepare-vegetables.mp4',
                                'audio' => 'https://example.com/audio/prepare-vegetables.mp3'
                            ],
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440006',
                                'video' => 'https://example.com/video/chop-vegetables.mp4',
                                'audio' => 'https://example.com/audio/chop-vegetables.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Make the Dressing',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => []
                    ],
                    [
                        'title' => 'Assemble the Bowl',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440007',
                                'video' => 'https://example.com/video/assemble-bowl.mp4',
                                'audio' => 'https://example.com/audio/assemble-bowl.mp3'
                            ]
                        ]
                    ]
                ]
            ]
        ];

        foreach ($recipes as $recipeData) {
            Recipe::create($recipeData);
        }
    }
}
