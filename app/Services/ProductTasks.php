<?php

namespace App\Services;

use App\Interfaces\ProductService;
use Illuminate\Support\Facades\Storage;
use App\Models\ProductsModel as Product;

class ProductTasks implements ProductService
{
    public function addItem(array $data)
    {
        if (isset($data['product_image'])) {
            $imagepath = Storage::disk('public')->putFile('productImages', $data['product_image']);
            $data['product_image'] = Storage::url($imagepath);
        }

        return Product::create($data);
    }

    public function updateItem(int $id, array $data)
    {
        $product = Product::findOrFail($id);
        $product->update($data);
        return $product;
    }

    public function deleteItem(int $id)
    {
        $product = Product::findOrFail($id);
        return $product->delete();
    }

    public function getProducts()
    {
        return Product::all();
    }

    function getSpecificProduct(int $id)
    {
        return Product::findOrFail($id);
    }   
}