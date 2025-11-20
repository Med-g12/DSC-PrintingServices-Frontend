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
        Schema::create('discounts_table', function (Blueprint $table) {
            $table->bigIncrements('discount_id');
            $table->double('discount_amount');
            $table->string('discount_name');
            $table->string('discount_code');
            $table->date('date_valid');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('discounts_table');
    }
};
