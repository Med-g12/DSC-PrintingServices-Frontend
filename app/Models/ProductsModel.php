<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductsModel extends Model
{
    /** @use HasFactory<\Database\Factories\ProductsModelFactory> */
    use HasFactory;

    protected $table = 'product_listing';

    protected $fillable = ['product_name', 'product_description', 'product_quantity', 'product_price', 'product_image'];

}
