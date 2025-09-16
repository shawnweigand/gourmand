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
        $recipes = [
            [
                'slug' => 'classic-chocolate-chip-cookies',
                'source_type' => 'website',
                'source_url' => 'https://example.com/chocolate-chip-cookies',
                'title' => 'Classic Chocolate Chip Cookies',
                'subtitle' => 'Soft and chewy cookies that melt in your mouth',
                'ready_in_minutes' => 30,
                'calories' => 150,
                'servings' => 24,
                'description' => 'These classic chocolate chip cookies are the perfect balance of crispy edges and soft centers. Made with brown sugar and vanilla extract for that traditional homemade taste.',
                'image' => 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=640&h=480&fit=crop',
                'equipment' => [
                    [
                        'name' => 'Stand Mixer',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop'
                    ],
                    [
                        'name' => 'Cookie Sheet',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop'
                    ],
                    [
                        'name' => 'Measuring Cups',
                        'image' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop'
                    ]
                ],
                'ingredients' => [
                    [
                        'name' => 'All-Purpose Flour',
                        'image' => 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&h=100&fit=crop',
                        'quantity' => '2.25',
                        'unit' => 'cups'
                    ],
                    [
                        'name' => 'Butter',
                        'image' => 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=100&h=100&fit=crop',
                        'quantity' => '1',
                        'unit' => 'cup'
                    ],
                    [
                        'name' => 'Brown Sugar',
                        'image' => 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&h=100&fit=crop',
                        'quantity' => '0.75',
                        'unit' => 'cup'
                    ],
                    [
                        'name' => 'Chocolate Chips',
                        'image' => 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=100&h=100&fit=crop',
                        'quantity' => '2',
                        'unit' => 'cups'
                    ],
                    [
                        'name' => 'Eggs',
                        'image' => 'https://images.unsplash.com/photo-1518569656558-1f25e69d93d5?w=100&h=100&fit=crop',
                        'quantity' => '2',
                        'unit' => 'large'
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
