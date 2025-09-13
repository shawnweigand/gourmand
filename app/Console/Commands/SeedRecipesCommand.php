<?php

namespace App\Console\Commands;

use App\Actions\SeedRecipesAction;
use Illuminate\Console\Command;

class SeedRecipesCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'recipes:seed {--count=5 : Number of recipes to create}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Seed the database with sample recipes and ingredients';

    /**
     * Execute the console command.
     */
    public function handle(SeedRecipesAction $action): int
    {
        $count = (int) $this->option('count');

        $this->info("Creating {$count} recipes with ingredients...");

        $bar = $this->output->createProgressBar($count);
        $bar->start();

        $recipes = $action->execute($count);

        foreach ($recipes as $recipe) {
            $bar->advance();
        }

        $bar->finish();
        $this->newLine();

        $this->info("Successfully created {$count} recipes!");

        // Show detailed information about each recipe and its ingredients
        foreach ($recipes as $recipe) {
            $this->info("\nRecipe: {$recipe->title}");
            $this->info("Ready in: {$recipe->ready_in_minutes} minutes | Servings: {$recipe->servings}");
            $this->info("Ingredients:");

            foreach ($recipe->ingredients as $ingredient) {
                $this->line("  - {$ingredient->pivot->amount} {$ingredient->pivot->units} {$ingredient->title} (Aisle: {$ingredient->aisle})");
            }
        }

        $this->table(
            ['ID', 'Title', 'Ready Time', 'Servings', 'Ingredients Count'],
            $recipes->map(function ($recipe) {
                return [
                    $recipe->id,
                    $recipe->title,
                    $recipe->ready_in_minutes . ' min',
                    $recipe->servings,
                    $recipe->ingredients()->count()
                ];
            })
        );

        return Command::SUCCESS;
    }
}
