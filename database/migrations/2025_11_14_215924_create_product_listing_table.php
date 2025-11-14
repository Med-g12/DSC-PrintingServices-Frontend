<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('product_listing', function (Blueprint $table) {
            $table->id();
            $table->string('product_name', 255);
            $table->text('product_description')->nullable();
            $table->integer('product_quantity')->default(0);
            $table->decimal('product_price', 10, 2);
            $table->string('product_image')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_listing');
    }
};
