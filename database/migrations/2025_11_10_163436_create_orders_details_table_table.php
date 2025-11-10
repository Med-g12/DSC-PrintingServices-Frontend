<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders_details_table', function (Blueprint $table) {
            $table->bigIncrements('order_details_id');
            $table->foreignId('order_id')->constrained('orders_table', 'order_id')->cascadeOnDelete();
            $table->foreignId('product_id')->constrained('products_table', 'product_id')->cascadeOnDelete();
            $table->integer('quantity');
            $table->double('item_price');
            $table->double('subtotal');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders_details_table');
    }
};
