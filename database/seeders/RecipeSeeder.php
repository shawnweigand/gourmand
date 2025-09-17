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
            'colander' => 'https://spoonacular.com/cdn/equipment_100x100/colander.jpg',
            'mixing-bowl' => 'https://spoonacular.com/cdn/equipment_100x100/mixing-bowl.jpg',
            'microwave' => 'https://spoonacular.com/cdn/equipment_100x100/microwave.jpg',
            'paper-towel' => 'https://spoonacular.com/cdn/equipment_100x100/paper-towel.jpg',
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
            'chicken-breast' => 'https://img.spoonacular.com/ingredients_100x100/chicken-breast.jpg',
            'flour-tortilla' => 'https://img.spoonacular.com/ingredients_100x100/flour-tortilla.jpg',
            'kale' => 'https://img.spoonacular.com/ingredients_100x100/kale.jpg',
            'tahini-sauce' => 'https://img.spoonacular.com/ingredients_100x100/tahini-sauce.jpg',
            'feta' => 'https://img.spoonacular.com/ingredients_100x100/feta.jpg',
            'honey' => 'https://img.spoonacular.com/ingredients_100x100/honey.jpg',
            'spice-blend' => 'https://img.spoonacular.com/ingredients_100x100/spice-blend.jpg',
            'dried-cherries' => 'https://img.spoonacular.com/ingredients_100x100/dried-cherries.jpg',
        ];

        $recipes = [
            [
                'slug' => 'idiot-proof-sausage-and-sun-dried-tomato-pasta',
                'source_type' => 'Home Chef',
                'source_url' => 'https://www.homechef.com/meals/idiot-proof-sausage-and-sun-dried-tomato-pasta',
                'title' => 'Idiot-Proof Sausage and Sun-Dried Tomato Pasta',
                'subtitle' => 'with herbed ricotta and Parmesan',
                'ready_in_minutes' => 25,
                'nutrition' => [
                    'calories' => 760,
                    'protein' => 38,
                    'carbs' => 70,
                    'fat' => 39,
                    'sugar' => 9
                ],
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
                'diets' => [],
                'allergens' => ['milk', 'wheat'],
                'trait' => 'popular',
                'intro_audio' => 'https://example.com/audio/chocolate-chip-cookies-intro.mp3',
                'instructions' => [
                    [
                        'title' => 'Cook Pasta',
                        'image' => 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440101',
                                'text' => 'Bring 8 cups of salted water to a boil. Add rigatoni and cook until al dente, 11-13 minutes. Reserve 1/2 cup pasta water, then drain.',
                                'video' => 'https://example.com/video/cook-pasta.mp4',
                                'audio' => 'https://example.com/audio/cook-pasta.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Prepare Ingredients',
                        'image' => 'https://images.unsplash.com/photo-1617196031431-0c21a7d556ec?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440102',
                                'text' => 'Chop parsley, mince shallot, and mix half the parsley with ricotta, salt, and pepper. Remove sausage from casing if needed.',
                                'video' => 'https://example.com/video/prepare-ingredients.mp4',
                                'audio' => 'https://example.com/audio/prepare-ingredients.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Cook Sausage',
                        'image' => 'https://images.unsplash.com/photo-1603073584290-310ef2b44120?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440103',
                                'text' => 'Heat 2 tsp. olive oil in a large pan over medium-high. Add sausage and half the red pepper flakes. Cook until browned and fully cooked, 4-6 minutes. Stir in shallots and cook 1-2 minutes more.',
                                'video' => 'https://example.com/video/cook-sausage.mp4',
                                'audio' => 'https://example.com/audio/cook-sausage.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Make Sauce',
                        'image' => 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440104',
                                'text' => 'Add tomato sauce, pesto, and Italian seasoning. Simmer 3-5 minutes, adding pasta water as needed. Stir in crème fraîche, parsley, salt, and pepper.',
                                'video' => 'https://example.com/video/make-sauce.mp4',
                                'audio' => 'https://example.com/audio/make-sauce.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Combine Pasta and Sauce',
                        'image' => 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440105',
                                'text' => 'Add cooked pasta to the pan. Toss until coated and heated through, 2-3 minutes. Stir in Parmesan.',
                                'video' => 'https://example.com/video/combine-pasta.mp4',
                                'audio' => 'https://example.com/audio/combine-pasta.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Plate and Garnish',
                        'image' => 'https://images.unsplash.com/photo-1603073584290-310ef2b44120?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440106',
                                'text' => 'Plate pasta and top with ricotta mixture. Garnish with parsley and remaining red pepper flakes to taste.',
                                'video' => 'https://example.com/video/plate-and-garnish.mp4',
                                'audio' => 'https://example.com/audio/plate-and-garnish.mp3'
                            ]
                        ]
                    ]
                ]
            ],
            [
                'slug' => 'chicken-feta-baby-kale-wraps',
                'source_type' => 'Blue Apron',
                'source_url' => 'https://www.blueapron.com/recipes/chicken-feta-baby-kale-wraps?page_source=cookbook',
                'title' => 'Chicken, Feta & Baby Kale Wraps',
                'subtitle' => 'with Dried Cherries & Tahini Sauce',
                'ready_in_minutes' => 15,
                'nutrition' => [
                    'calories' => 500,
                    'protein' => 28,
                    'carbs' => 42,
                    'fat' => 22,
                    'sugar' => 12
                ],
                'servings' => 2,
                'description' => 'Soft flour tortillas filled with tender chicken, baby kale, tangy feta, and sweet dried cherries, tossed in a nutty garlic tahini and honey dressing. A quick, flavorful wrap perfect for a healthy weeknight meal.',
                'image' => 'https://rfprodv2-ba-image.azureedge.net/image/1886x1258/blueapron/06d15937-ad2a-4ecc-9821-266c199740dd.jpg',
                'equipment' => [
                    [
                        'name' => 'Medium Non-Stick Pan',
                        'image' => $equipmentImages['frying-pan']
                    ],
                    [
                        'name' => 'Mixing Bowl',
                        'image' => $equipmentImages['mixing-bowl']
                    ],
                    [
                        'name' => 'Microwave',
                        'image' => $equipmentImages['microwave']
                    ],
                    [
                        'name' => 'Paper Towels',
                        'image' => $equipmentImages['paper-towel']
                    ]
                ],
                'ingredients' => [
                    [
                        'name' => 'Boneless Chicken Breast Pieces',
                        'image' => $ingredientImages['chicken-breast'],
                        'quantity' => '10',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Flour Tortillas',
                        'image' => $ingredientImages['flour-tortilla'],
                        'quantity' => '2',
                        'unit' => 'each'
                    ],
                    [
                        'name' => 'Baby Kale',
                        'image' => $ingredientImages['kale'],
                        'quantity' => '3',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Garlic-Tahini Sauce',
                        'image' => $ingredientImages['tahini-sauce'],
                        'quantity' => '3',
                        'unit' => 'tbsp'
                    ],
                    [
                        'name' => 'Feta Cheese',
                        'image' => $ingredientImages['feta'],
                        'quantity' => '2',
                        'unit' => 'oz.'
                    ],
                    [
                        'name' => 'Honey',
                        'image' => $ingredientImages['honey'],
                        'quantity' => '2',
                        'unit' => 'tsp'
                    ],
                    [
                        'name' => 'Weeknight Hero Spice Blend',
                        'image' => $ingredientImages['spice-blend'],
                        'quantity' => '0.5',
                        'unit' => 'tbsp'
                    ],
                    [
                        'name' => 'Dried Tart Cherries',
                        'image' => $ingredientImages['dried-cherries'],
                        'quantity' => '3',
                        'unit' => 'tbsp'
                    ]
                ],
                'diets' => [],
                'allergens' => ['milk', 'wheat', 'tree-nuts'],
                'trait' => 'popular',
                'intro_audio' => 'https://example.com/audio/chicken-feta-baby-kale-wraps-intro.mp3',
                'instructions' => [
                    [
                        'title' => 'Prepare Ingredients & Make Salad',
                        'image' => 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440201',
                                'text' => 'Wash and dry fresh produce. In a large bowl, whisk together garlic tahini sauce, honey, and a drizzle of olive oil. Add kale, cherries, and crumbled feta. Season with salt and pepper. Toss to coat.',
                                'video' => 'https://example.com/video/make-salad.mp4',
                                'audio' => 'https://example.com/audio/make-salad.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Cook Chicken',
                        'image' => 'https://images.unsplash.com/photo-1603073584290-310ef2b44120?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440202',
                                'text' => 'Pat chicken dry and season with salt, pepper, and spice blend. Heat a drizzle of olive oil in a medium pan over medium-high heat. Add chicken in an even layer. Cook 3-4 minutes without stirring until lightly browned, then stir occasionally 3-4 minutes more until cooked through. Turn off heat.',
                                'video' => 'https://example.com/video/cook-chicken.mp4',
                                'audio' => 'https://example.com/audio/cook-chicken.mp3'
                            ]
                        ]
                    ],
                    [
                        'title' => 'Assemble Wraps & Serve',
                        'image' => 'https://images.unsplash.com/photo-1617196031431-0c21a7d556ec?w=400&h=300&fit=crop',
                        'substeps' => [
                            [
                                'uuid' => '550e8400-e29b-41d4-a716-446655440203',
                                'text' => 'Wrap tortillas in a damp paper towel and microwave 1 minute until heated. Divide salad and cooked chicken among tortillas. Fold the three adjacent sides over the filling, roll tightly, and halve on an angle. Serve seam side down.',
                                'video' => 'https://example.com/video/assemble-wraps.mp4',
                                'audio' => 'https://example.com/audio/assemble-wraps.mp3'
                            ]
                        ]
                    ]
                ]
            ],
        ];

        foreach ($recipes as $recipeData) {
            Recipe::create($recipeData);
        }
    }
}
