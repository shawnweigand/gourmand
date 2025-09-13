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
            $table->unsignedBigInteger('spoonacular_id')->unique();
            $table->string('image');
            $table->string('title');
            $table->text('summary');
            $table->string('source');
            $table->integer('ready_in_minutes');
            $table->integer('servings');
            $table->json('traits'); // Array of strings
            $table->json('nutrition'); // Array of objects with calories, carbs, fat, protein
            $table->json('instructions'); // Array of objects with order and step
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
