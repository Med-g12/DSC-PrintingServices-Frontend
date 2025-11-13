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
        Schema::create('orders_table', function (Blueprint $table) {
            $table->bigIncrements('order_id');
            $table->foreignId('discount_id')->nullable()->constrained('discounts_table', 'discount_id')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users_table', 'user_id')->cascadeOnDelete();
            $table->string('courier')->default('J&T');
            $table->date('order_date');
            $table->double('total_price');
            $table->string('status')->default('pending');
            $table->string('payment_method');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders_table');
    }
};
