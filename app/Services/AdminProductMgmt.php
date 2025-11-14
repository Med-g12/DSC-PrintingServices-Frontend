<?php

namespace App\Services;

use App\Interfaces\ProductManagementInterface;
use App\Interfaces\ProductViewerInterface;
use App\Models\ProductsModel;
use Illuminate\Support\Facades\Storage;

class AdminProductMgmt implements ProductManagementInterface, ProductViewerInterface
{

    public function addProduct(array $data)
    {
        // Dire i-implement and sa pag add ug products bro. 
        // Dapat naay image upload bro pero ang filepath lang ang ma save
        // Ma studyhan nimo na siya sa STORAGE part sa laravel docu
    
     // Handle image upload if exists
        if (isset($data['product_image'])) {
            $path = $data['product_image']->store('products', 'public');
            $data['product_image'] = $path;
        }

        return ProductsModel::create($data);
    }


    public function updateProduct(int $id, array $data)
    {
        $product = ProductsModel::find($id);

        if (!$product) {
            return null;
        }

        // Handle image upload if exists
        if (isset($data['product_image']) && $data['product_image'] instanceof \Illuminate\Http\UploadedFile) {
            $data['product_image'] = $data['product_image']->store('product_images', 'public');
        }

        // Update only columns that exist in $fillable
        $product->update($data);

        return $product;
    }
    public function deleteProduct(int $id)
    {
        //delete

        $product = ProductsModel::find($id);
        if (!$product) return false;

        if ($product->product_image) {
            Storage::disk('public')->delete($product->product_image);
        }

        return $product->delete();
    }

    public function getAllproducts()
    {
        // Get all products dre, dali rani.
         return ProductsModel::all();
    }
    public function viewProductDetails(int $id)
    {
        // Same ra sa getAllproducts, need ra nimo dre mag specify ug id para ma fetch specific product
        return ProductsModel::find($id); // returns null if not found
    }

    // NOTE: 
    // Naa sa coNTROLL
}