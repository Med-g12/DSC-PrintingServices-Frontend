<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductsModel extends Model
{
    /** @use HasFactory<\Database\Factories\ProductsModelFactory> */
    use HasFactory;

    protected $table = 'products_table';
    protected $primaryKey = 'product_id';

    protected $fillable = ['product_name', 'product_description', 'product_quantity', 'product_price', 'product_image'];

}
