<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ProductTasks;
use App\Services\AdminProductMgmt;
use App\Http\Requests\AddProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Requests\ProductListingRequest;
use App\Http\Requests\ProductListingRequests;

class ProductsModelController extends Controller
{

    protected $service;

    public function __construct(AdminProductMgmt $service)
    {
        $this->service = $service;
    }

    public function addProduct(AddProductRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('product_image')) {
            $data['product_image'] = $request->file('product_image');
        }

        $product = $this->service->addProduct($data);

        return response()->json([
            'message' => 'Product created successfully',
            'data' => $product
        ], 201);
    }


    public function updateProduct(UpdateProductRequest $Updaterequest, $id)
    {
        $data = $Updaterequest->validated();

        if ($Updaterequest->hasFile('product_image')) {
            $data['product_image'] = $Updaterequest->file('product_image')->store('products', 'public');
        }

        $product = $this->service->updateProduct($id, $data);

        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        return response()->json([
            'message' => 'Product updated successfully',
            'data' => $product
        ]);
    }

    public function deleteProduct($id)
    {
        $deleted = $this->service->deleteProduct($id);

        if (!$deleted) {
            return response()->json(['message' => 'Product not found or could not be deleted'], 404);
        }

        return response()->json(['message' => 'Product deleted successfully']);
    }

    public function getAllproducts()
    {
        $products = $this->service->getAllproducts();
        return response()->json(['data' => $products]);
    }

    public function viewProductDetails($id)
    {
        $product = $this->service->viewProductDetails($id);

        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        return response()->json(['data' => $product]);
    }
}
