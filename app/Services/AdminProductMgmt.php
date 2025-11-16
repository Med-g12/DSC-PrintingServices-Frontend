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

        if (isset($data['product_image'])) {
            $data['product_image'] = $data['product_image']->store('product_images', 'public');
        }

        $product->update($data);

        return $product;
    }
    public function deleteProduct(int $id)
    {
        //delete

        $product = ProductsModel::find($id);
        if (!$product)
            return false;

        if ($product->product_image) {
            Storage::disk('public')->delete($product->product_image);
        }

        return $product->delete();
    }

    public function getAllproducts()
    {
        return ProductsModel::all();
    }
    public function viewProductDetails(int $id)
    {
        return ProductsModel::find($id);
    }

}