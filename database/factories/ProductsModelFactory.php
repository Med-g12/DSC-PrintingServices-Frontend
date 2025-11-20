<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ProductsModel>
 */
class ProductsModelFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'product_name' => $this->faker->word(),
            'product_description' => $this->faker->paragraph(),
            'product_quantity' => $this->faker->numberBetween(1, 100),
            'product_price' => $this->faker->randomFloat(2, 1, 1000),
        ];
    }
}
