<?php

namespace Database\Seeders;

use App\Models\Recipe;
use Illuminate\Database\Seeder;

class RecipeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // $equipmentImages = [
        //     'pot' => 'https://spoonacular.com/cdn/equipment_100x100/stock-pot.jpg',
        //     'name' => 'https://spoonacular.com/cdn/equipment_100x100/mixing-bowl.jpg',
        //     'frying-pan' => 'https://spoonacular.com/cdn/equipment_100x100/pan.jpg',
        //     'colander' => 'https://spoonacular.com/cdn/equipment_100x100/colander.jpg',
        //     'mixing-bowl' => 'https://spoonacular.com/cdn/equipment_100x100/mixing-bowl.jpg',
        //     'microwave' => 'https://spoonacular.com/cdn/equipment_100x100/microwave.jpg',
        //     'paper-towel' => 'https://spoonacular.com/cdn/equipment_100x100/paper-towel.jpg',
        // ];

        // $ingredientImages = [
        //     'tomato-sauce' => 'https://spoonacular.com/cdn/ingredients_100x100/tomato-sauce-or-pasta-sauce.jpg',
        //     'pork-sausage' => 'https://img.spoonacular.com/ingredients_100x100/raw-pork-sausage.png',
        //     'rigatoni' => 'https://img.spoonacular.com/ingredients_100x100/rigatoni.jpg',
        //     'ricotta' => 'https://img.spoonacular.com/ingredients_100x100/ricotta-cheese.jpg',
        //     'shallot' => 'https://img.spoonacular.com/ingredients_100x100/shallots.jpg',
        //     'sundried-tomato-pesto' => 'https://img.spoonacular.com/ingredients_100x100/sundried-tomato-pesto.png',
        //     'sour-cream' => 'https://img.spoonacular.com/ingredients_100x100/sour-cream.jpg',
        //     'parmesan' => 'https://img.spoonacular.com/ingredients_100x100/parmesan.jpg',
        //     'parsley' => 'https://img.spoonacular.com/ingredients_100x100/parsley.jpg',
        //     'red-pepper-flakes' => 'https://img.spoonacular.com/ingredients_100x100/red-pepper-flakes.jpg',
        //     'dried-herbs' => 'https://img.spoonacular.com/ingredients_100x100/dried-herbs.png',
        //     'chicken-breast' => 'https://img.spoonacular.com/ingredients_100x100/chicken-breast.jpg',
        //     'flour-tortilla' => 'https://img.spoonacular.com/ingredients_100x100/flour-tortilla.jpg',
        //     'kale' => 'https://img.spoonacular.com/ingredients_100x100/kale.jpg',
        //     'tahini-sauce' => 'https://img.spoonacular.com/ingredients_100x100/tahini-sauce.jpg',
        //     'feta' => 'https://img.spoonacular.com/ingredients_100x100/feta.jpg',
        //     'honey' => 'https://img.spoonacular.com/ingredients_100x100/honey.jpg',
        //     'spice-blend' => 'https://img.spoonacular.com/ingredients_100x100/spice-blend.jpg',
        //     'dried-cherries' => 'https://img.spoonacular.com/ingredients_100x100/dried-cherries.jpg',
        // ];

        // $recipes = [
        //     [
        //         'slug' => 'idiot-proof-sausage-and-sun-dried-tomato-pasta',
        //         'source_type' => 'Home Chef',
        //         'source_url' => 'https://www.homechef.com/meals/idiot-proof-sausage-and-sun-dried-tomato-pasta',
        //         'title' => 'Idiot-Proof Sausage and Sun-Dried Tomato Pasta',
        //         'subtitle' => 'with Herbed Ricotta and Parmesan',
        //         'ready_in_minutes' => 25,
        //         'nutrition' => [
        //             'calories' => 760,
        //             'protein' => 38,
        //             'carbs' => 70,
        //             'fat' => 39,
        //             'sugar' => 9,
        //         ],
        //         'servings' => 2,
        //         'description' => 'A hearty, protein-rich pasta dish featuring savory Italian pork sausage and a bold sun-dried tomato pesto sauce. Tossed with rigatoni and a touch of crème fraîche for creaminess, the pasta is finished with Parmesan and fresh parsley. A dollop of herbed ricotta adds a cool, creamy contrast, while a sprinkle of red pepper flakes brings mild heat.',
        //         'image' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/sausage-and-sun-dried-tomato-pasta%3Acover.jpg',
        //         'equipment' => [
        //             [
        //                 'name' => 'Medium Pot',
        //                 'image' => $equipmentImages['pot'],
        //             ],
        //             [
        //                 'name' => 'Mixing Bowl',
        //                 'image' => $equipmentImages['mixing-bowl'],
        //             ],
        //             [
        //                 'name' => 'Large Non-Stick Pan',
        //                 'image' => $equipmentImages['frying-pan'],
        //             ],
        //             [
        //                 'name' => 'Colander/Strainer',
        //                 'image' => $equipmentImages['colander'],
        //             ],
        //         ],
        //         'ingredients' => [
        //             [
        //                 'name' => 'Tomato Sauce',
        //                 'image' => $ingredientImages['tomato-sauce'],
        //                 'quantity' => '8',
        //                 'unit' => 'fl. oz.',
        //             ],
        //             [
        //                 'name' => 'Italian Pork Sausage',
        //                 'image' => $ingredientImages['pork-sausage'],
        //                 'quantity' => '8',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Rigatoni',
        //                 'image' => $ingredientImages['rigatoni'],
        //                 'quantity' => '5',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Part-Skim Ricotta Cheese',
        //                 'image' => $ingredientImages['ricotta'],
        //                 'quantity' => '2',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Shallot',
        //                 'image' => $ingredientImages['shallot'],
        //                 'quantity' => '1',
        //                 'unit' => 'medium',
        //             ],
        //             [
        //                 'name' => 'Sun-Dried Tomato Pesto',
        //                 'image' => $ingredientImages['sundried-tomato-pesto'],
        //                 'quantity' => '1',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Crème Fraîche',
        //                 'image' => $ingredientImages['sour-cream'],
        //                 'quantity' => '1',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Shredded Parmesan Cheese',
        //                 'image' => $ingredientImages['parmesan'],
        //                 'quantity' => '0.5',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Parsley',
        //                 'image' => $ingredientImages['parsley'],
        //                 'quantity' => '0.25',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Red Pepper Flakes',
        //                 'image' => $ingredientImages['red-pepper-flakes'],
        //                 'quantity' => '0.25',
        //                 'unit' => 'tsp.',
        //             ],
        //             [
        //                 'name' => 'Italian Seasoning Blend',
        //                 'image' => $ingredientImages['dried-herbs'],
        //                 'quantity' => '1',
        //                 'unit' => 'tsp.',
        //             ],
        //         ],
        //         'diets' => [],
        //         'allergens' => ['milk', 'wheat'],
        //         'spice' => 2,
        //         'ai_enabled' => true,
        //         'intro_audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Arecipe-intro.mp3',
        //         'instructions' => [
        //             [
        //               'title' => 'Cook the Pasta',
        //               'image' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/pasta-in-pot.webp',
        //               'uuid' => '550e8400-e29b-41d4-a716-446655440101',
        //               'substeps' => [
        //                 [
        //                   'text' => 'Bring 8 cups of lightly salted water to a boil in a medium pot. Once water is boiling, add pasta and cook until al dente.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Aadd-pasta-to-pot.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Aboil-water-8-cups-add-pasta.mp3'
        //                 ],
        //                 [
        //                     'text' => 'Set a timer for 11-13 minutes. While pasta cooks, continue recipe.',
        //                     'video' => 'https://example.com/video/continue-recipe.mp4',
        //                     'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Aset-timer-cook-pasta-11-13-min.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Remove the pot with pasta from the burner. Reserve 1/2 cup of pasta cooking water. Drain the pasta in a colander/strainer.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Adraining-pasta-into-colander.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Astrain-pasta-save-pasta-water.mp3'
        //                 ]
        //               ]
        //             ],
        //             [
        //               'title' => 'Prepare the Ingredients',
        //               'image' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/ricotta-and-parsley-in-bowl.jpg',
        //               'uuid' => '550e8400-e29b-41d4-a716-446655440102',
        //               'substeps' => [
        //                 [
        //                   'text' => 'Stem and finely chop parsley.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Achopping-parsley.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Achop-parsley.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Peel and mince shallots.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Amincing-shallots.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Amince-shallots.mp3'
        //                 ],
        //                 [
        //                   'text' => 'In a mixing bowl, combine half the parsley (reserve remaining for sauce and garnish), ricotta, and a pinch of salt and pepper. Set aside.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Amix-ricotta-and-parsely-in-bowl.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Amix-parsley-ricotta-in-bowl.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Remove Italian sausage from casing, if necessary.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Aremove-sausage-from-casing.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Aremove-sausage-from-casing.mp3'
        //                 ]
        //               ]
        //             ],
        //             [
        //               'title' => 'Cook the Sausage',
        //               'image' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/ground-sausage-in-pan.jpg',
        //               'uuid' => '550e8400-e29b-41d4-a716-446655440103',
        //               'substeps' => [
        //                 [
        //                   'text' => 'Place a large non-stick pan over medium-high heat and add a drizzle of olive oil.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Aadd-oil-to-pan.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Aadd-oil-to-pan.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Add sausage and half the red pepper flakes (use less if spice-averse; reserve remaining for garnish) to hot pan. Break into smaller pieces until no pink remains and sausage reaches a minimum internal temperature of 160 degrees, 4-6 minutes.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Acook-sausage-and-pepper-flakes-in-pan.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Acook-sauage-and-pepper-flakes-in-pan.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Add shallots and stir occasionally until slightly softened, 1-2 minutes.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Aadd-shallots-to-sausage-pan.mp4',
        //                   'audio' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/audio%3Aadd-shallots-and-stir.mp3'
        //                 ]
        //               ]
        //             ],
        //             [
        //               'title' => 'Add the Sauce',
        //               'image' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/ground-sausage-with-sauce-in-pan.jpg',
        //               'uuid' => '550e8400-e29b-41d4-a716-446655440104',
        //               'substeps' => [
        //                 [
        //                   'text' => 'Add Italian seasoning, pesto, and tomato sauce to hot pan. Stir to combine and bring to a simmer.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Aadd-spice-and-sauce-to-sausage-in-pan.mp4',
        //                   'audio' => 'https://example.com/audio/add-tomato-sauce.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Once simmering, stir occasionally until sauce is slightly thickened, 3-5 minutes.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Astir-sausage-pan-until-sauce-thick.mp4',
        //                   'audio' => 'https://example.com/audio/toss-pasta.mp3'
        //                 ],
        //                 [
        //                   'text' => 'If too thick, add reserved pasta cooking water, 1 Tbsp. at a time, until desired consistency is reached.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Aadd-water-to-sausage-sauce-pan.mp4',
        //                   'audio' => 'https://example.com/audio/toss-pasta.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Stir in creme fraiche, half the remaining parsley (reserve remaining for garnish), and a pinch of salt and pepper until combined, 1-2 minutes.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Astir-cream-sausage-sauce-in-pan.mp4',
        //                   'audio' => 'https://example.com/audio/finish-sauce.mp3'
        //                 ]
        //               ]
        //             ],
        //             [
        //               'title' => 'Add Pasta and Finish Dish',
        //               'image' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/ground-sausage-and-pasta-with-sauce-in-pan.jpg',
        //               'uuid' => '550e8400-e29b-41d4-a716-446655440105',
        //               'substeps' => [
        //                 [
        //                   'text' => 'Add pasta to hot pan. Stir occasionally until coated and heated through, 2-3 minutes.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Aadd-pasta-to-sausage-sauce-pan.mp4',
        //                   'audio' => 'https://example.com/audio/toss-pasta.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Remove from burner. Stir in Parmesan until combined.',
        //                   'video' => 'https://pub-8b1986a538404c9589fd24e114ff57a4.r2.dev/vid%3Amix-parmesan-to-pasta-sauce-pan.mp4',
        //                   'audio' => 'https://example.com/audio/add-parmesan.mp3'
        //                 ],
        //                 [
        //                   'text' => 'Plate dish as pictured on front of card, topping pasta with ricotta mixture. Garnish with remaining parsley and remaining red pepper flakes (to taste). Bon appétit!',
        //                   'video' => 'https://example.com/video/garnish-pasta.mp4',
        //                   'audio' => 'https://example.com/audio/garnish-pasta.mp3'
        //                 ]
        //               ]
        //             ]
        //         ],
        //     ],
        //     [
        //         'slug' => 'chicken-feta-baby-kale-wraps',
        //         'source_type' => 'Blue Apron',
        //         'source_url' => 'https://www.blueapron.com/recipes/chicken-feta-baby-kale-wraps?page_source=cookbook',
        //         'title' => 'Chicken, Feta & Baby Kale Wraps',
        //         'subtitle' => 'with Dried Cherries & Tahini Sauce',
        //         'ready_in_minutes' => 15,
        //         'nutrition' => [
        //             'calories' => 500,
        //             'protein' => 28,
        //             'carbs' => 42,
        //             'fat' => 22,
        //             'sugar' => 12,
        //         ],
        //         'servings' => 2,
        //         'description' => 'Soft flour tortillas filled with tender chicken, baby kale, tangy feta, and sweet dried cherries, tossed in a nutty garlic tahini and honey dressing. A quick, flavorful wrap perfect for a healthy weeknight meal.',
        //         'image' => 'https://rfprodv2-ba-image.azureedge.net/image/1886x1258/blueapron/06d15937-ad2a-4ecc-9821-266c199740dd.jpg',
        //         'equipment' => [
        //             [
        //                 'name' => 'Medium Non-Stick Pan',
        //                 'image' => $equipmentImages['frying-pan'],
        //             ],
        //             [
        //                 'name' => 'Mixing Bowl',
        //                 'image' => $equipmentImages['mixing-bowl'],
        //             ],
        //             [
        //                 'name' => 'Microwave',
        //                 'image' => $equipmentImages['microwave'],
        //             ],
        //             [
        //                 'name' => 'Paper Towels',
        //                 'image' => $equipmentImages['paper-towel'],
        //             ],
        //         ],
        //         'ingredients' => [
        //             [
        //                 'name' => 'Boneless Chicken Breast Pieces',
        //                 'image' => $ingredientImages['chicken-breast'],
        //                 'quantity' => '10',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Flour Tortillas',
        //                 'image' => $ingredientImages['flour-tortilla'],
        //                 'quantity' => '2',
        //                 'unit' => 'each',
        //             ],
        //             [
        //                 'name' => 'Baby Kale',
        //                 'image' => $ingredientImages['kale'],
        //                 'quantity' => '3',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Garlic-Tahini Sauce',
        //                 'image' => $ingredientImages['tahini-sauce'],
        //                 'quantity' => '3',
        //                 'unit' => 'tbsp',
        //             ],
        //             [
        //                 'name' => 'Feta Cheese',
        //                 'image' => $ingredientImages['feta'],
        //                 'quantity' => '2',
        //                 'unit' => 'oz.',
        //             ],
        //             [
        //                 'name' => 'Honey',
        //                 'image' => $ingredientImages['honey'],
        //                 'quantity' => '2',
        //                 'unit' => 'tsp',
        //             ],
        //             [
        //                 'name' => 'Weeknight Hero Spice Blend',
        //                 'image' => $ingredientImages['spice-blend'],
        //                 'quantity' => '0.5',
        //                 'unit' => 'tbsp',
        //             ],
        //             [
        //                 'name' => 'Dried Tart Cherries',
        //                 'image' => $ingredientImages['dried-cherries'],
        //                 'quantity' => '3',
        //                 'unit' => 'tbsp',
        //             ],
        //         ],
        //         'diets' => [],
        //         'allergens' => ['milk', 'wheat', 'tree-nuts'],
        //         'spice' => 1,
        //         'ai_enabled' => false,
        //         'intro_audio' => 'https://example.com/audio/chicken-feta-baby-kale-wraps-intro.mp3',
        //         'instructions' => [
        //             [
        //                 'title' => 'Prepare Ingredients & Make Salad',
        //                 'image' => 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
        //                 'uuid' => '550e8400-e29b-41d4-a716-446655440201',
        //                 'substeps' => [
        //                     [
        //                         'text' => 'Wash and dry fresh produce. In a large bowl, whisk together garlic tahini sauce, honey, and a drizzle of olive oil. Add kale, cherries, and crumbled feta. Season with salt and pepper. Toss to coat.',
        //                         'video' => 'https://example.com/video/make-salad.mp4',
        //                         'audio' => 'https://example.com/audio/make-salad.mp3',
        //                     ],
        //                 ],
        //             ],
        //             [
        //                 'title' => 'Cook Chicken',
        //                 'image' => 'https://images.unsplash.com/photo-1603073584290-310ef2b44120?w=400&h=300&fit=crop',
        //                 'uuid' => '550e8400-e29b-41d4-a716-446655440202',
        //                 'substeps' => [
        //                     [
        //                         'text' => 'Pat chicken dry and season with salt, pepper, and spice blend. Heat a drizzle of olive oil in a medium pan over medium-high heat. Add chicken in an even layer. Cook 3-4 minutes without stirring until lightly browned, then stir occasionally 3-4 minutes more until cooked through. Turn off heat.',
        //                         'video' => 'https://example.com/video/cook-chicken.mp4',
        //                         'audio' => 'https://example.com/audio/cook-chicken.mp3',
        //                     ],
        //                 ],
        //             ],
        //             [
        //                 'title' => 'Assemble Wraps & Serve',
        //                 'image' => 'https://images.unsplash.com/photo-1617196031431-0c21a7d556ec?w=400&h=300&fit=crop',
        //                 'uuid' => '550e8400-e29b-41d4-a716-446655440203',
        //                 'substeps' => [
        //                     [
        //                         'text' => 'Wrap tortillas in a damp paper towel and microwave 1 minute until heated. Divide salad and cooked chicken among tortillas. Fold the three adjacent sides over the filling, roll tightly, and halve on an angle. Serve seam side down.',
        //                         'video' => 'https://example.com/video/assemble-wraps.mp4',
        //                         'audio' => 'https://example.com/audio/assemble-wraps.mp3',
        //                     ],
        //                 ],
        //             ],
        //         ],
        //     ],
        // ];

        // // Get the first user
        // $firstUser = \App\Models\User::first();

        // if ($firstUser) {
        //     foreach ($recipes as $recipeData) {
        //         $recipe = Recipe::create($recipeData);

        //         // Attach the recipe to the first user with unlocked and saved status
        //         $firstUser->recipes()->attach($recipe->id, [
        //             'unlocked' => true,
        //             'saved' => false, // Set to false by default, user can save manually
        //             'expiration' => null,
        //         ]);
        //     }
        // } else {
        //     // If no users exist, just create recipes without attaching
        //     foreach ($recipes as $recipeData) {
        //         Recipe::create($recipeData);
        //     }
        // }
    }
}
