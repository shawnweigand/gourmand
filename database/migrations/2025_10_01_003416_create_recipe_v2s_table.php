<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('recipe_v2s', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            
            // Basic recipe information
            $table->string('title');
            $table->string('subtitle')->nullable();
            $table->text('description')->nullable();
            $table->integer('servings');
            $table->integer('cook_time'); // in minutes
            
            // Recipe attributes
            $table->string('diet')->nullable();
            $table->string('allergies')->nullable();
            $table->string('cuisine')->nullable();
            $table->integer('spice')->default(0); // 0-5 scale
            $table->string('meal_type')->nullable();
            
            // Nutrition information (per serving)
            $table->integer('calories')->nullable();
            $table->decimal('protein', 8, 2)->nullable(); // grams
            $table->decimal('carbs', 8, 2)->nullable(); // grams
            $table->decimal('fat', 8, 2)->nullable(); // grams
            
            // Media
            $table->string('image_url')->nullable();
            
            // JSON fields for complex data
            $table->json('ingredients'); // array of {name, quantity, unit}
            $table->json('equipment')->nullable(); // array of {name}
            $table->json('instructions'); // array of {description, image_url, substeps: [{description}]}
            $table->boolean('is_draft')->default(true);
            $table->boolean('is_saved')->default(false);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('recipe_v2s');
    }
};
