<?php

return [
    'local' => [
        'tiers' => [
            [
                'name' => 'Entrée',
                'stripe_product_id' => 'prod_TCfpZZIcBJSTUf',
                'icon' => 'chef-hat',
                'price' => [
                    'monthly' => [
                        'price' => 1,
                        'stripe_price_id' => 'price_1SGGTPIP60RQgiQ3YXSxiqN2',
                    ],
                    'yearly' => [
                        'price' => 9,
                        'stripe_price_id' => 'price_1SGGTgIP60RQgiQ3ibaOsDap',
                    ],
                ],
                'description' => 'Perfect for home cooks exploring new recipes',
                'highlight' => true,
                'badge' => '80% Off (Limited Time Offer)',
                'features' => [
                    [
                        'name' => '20 Recipe Generations/Month',
                        'description' => 'Generate up to 20 AI-powered recipes per month',
                        'included' => true,
                    ],
                    [
                        'name' => 'Step-by-Step Instructions',
                        'description' => 'Easy to follow images and instructions',
                        'included' => true,
                    ],
                    [
                        'name' => 'Personal Cookbook',
                        'description' => 'Save and organize your favorite recipes',
                        'included' => true,
                    ],
                    [
                        'name' => 'Shareable Recipe Links',
                        'description' => 'Share your recipes with friends and family',
                        'included' => true,
                    ],
                    [
                        'name' => 'Checkout Ingredients to Instacart',
                        'description' => 'Coming soon',
                        'included' => false,
                    ],
                    [
                        'name' => 'Export to PDF',
                        'description' => 'Coming soon',
                        'included' => false,
                    ]
                ],
            ],
            // [
            //     'name' => 'Pro',
            //     'icon' => 'sparkles',
            //     'price' => [
            //         'monthly' => 19,
            //         'yearly' => 190,
            //     ],
            //     'description' => 'Ideal for passionate cooks and food enthusiasts',
            //     'highlight' => true,
            //     'badge' => 'Most Popular',
            //     'features' => [
            //         [
            //             'name' => 'Unlimited Recipe Credits',
            //             'description' => 'Generate unlimited AI-powered recipes',
            //             'included' => true,
            //         ],
            //         [
            //             'name' => 'Advanced Customization',
            //             'description' => 'Full control over dietary preferences and restrictions',
            //             'included' => true,
            //         ],
            //         [
            //             'name' => 'Kitchen Assistant',
            //             'description' => 'AI-powered cooking guidance and tips',
            //             'included' => true,
            //         ],
            //         [
            //             'name' => 'Priority Support',
            //             'description' => '24/7 priority email and chat support',
            //             'included' => true,
            //         ],
            //     ],
            // ],
        ]
    ],
    'production' => [
        'tiers' => [
            [
                'name' => 'Entrée',
                'stripe_product_id' => 'prod_TDCnsWkLUz4iOG',
                'icon' => 'chef-hat',
                'price' => [
                    'monthly' => [
                        'price' => 1,
                        'stripe_price_id' => 'price_1SGmOJRH1QjYBffLffjR3q7S',
                    ],
                    'yearly' => [
                        'price' => 9,
                        'stripe_price_id' => 'price_1SGmRARH1QjYBffLBREXK5vm',
                    ],
                ],
                'description' => 'Perfect for home cooks exploring new recipes',
                'highlight' => true,
                'badge' => '80% Off (Limited Time Offer)',
                'features' => [
                    [
                        'name' => '20 Recipe Generations/Month',
                        'description' => 'Generate up to 20 AI-powered recipes per month',
                        'included' => true,
                    ],
                    [
                        'name' => 'Step-by-Step Instructions',
                        'description' => 'Easy to follow images and instructions',
                        'included' => true,
                    ],
                    [
                        'name' => 'Personal Cookbook',
                        'description' => 'Save and organize your favorite recipes',
                        'included' => true,
                    ],
                    [
                        'name' => 'Shareable Recipe Links',
                        'description' => 'Share your recipes with friends and family',
                        'included' => true,
                    ],
                    [
                        'name' => 'Checkout Ingredients to Instacart',
                        'description' => 'Coming soon',
                        'included' => false,
                    ],
                    [
                        'name' => 'Export to PDF',
                        'description' => 'Coming soon',
                        'included' => false,
                    ]
                ],
            ],
            // [
            //     'name' => 'Pro',
            //     'icon' => 'sparkles',
            //     'price' => [
            //         'monthly' => 19,
            //         'yearly' => 190,
            //     ],
            //     'description' => 'Ideal for passionate cooks and food enthusiasts',
            //     'highlight' => true,
            //     'badge' => 'Most Popular',
            //     'features' => [
            //         [
            //             'name' => 'Unlimited Recipe Credits',
            //             'description' => 'Generate unlimited AI-powered recipes',
            //             'included' => true,
            //         ],
            //         [
            //             'name' => 'Advanced Customization',
            //             'description' => 'Full control over dietary preferences and restrictions',
            //             'included' => true,
            //         ],
            //         [
            //             'name' => 'Kitchen Assistant',
            //             'description' => 'AI-powered cooking guidance and tips',
            //             'included' => true,
            //         ],
            //         [
            //             'name' => 'Priority Support',
            //             'description' => '24/7 priority email and chat support',
            //             'included' => true,
            //         ],
            //     ],
            // ],
        ]
    ]
];
