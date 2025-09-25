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
        Schema::create('recipes', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('source_type')->nullable();
            $table->string('source_url')->nullable();
            $table->string('title');
            $table->string('subtitle');
            $table->integer('ready_in_minutes');
            $table->json('nutrition'); // Object with calories, protein, carbs, fat
            $table->integer('servings');
            $table->text('description');
            $table->string('image');
            $table->json('equipment'); // Array of objects with name and image
            $table->json('ingredients'); // Array of objects with name, image, quantity, unit
            $table->json('diets'); // Array of strings
            $table->json('allergens'); // Array of strings
            $table->integer('spice')->default(0); // Spice level from 0-5
            $table->string('intro_audio')->nullable();
            $table->json('instructions'); // Array of objects with title, image, substeps (substeps have uuid, text, video, audio)
            $table->boolean('ai_enabled')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('recipes');
    }
};
