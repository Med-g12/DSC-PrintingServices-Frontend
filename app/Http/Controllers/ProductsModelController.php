<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ProductTasks;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Requests\ProductListingRequests;

class ProductsModelController extends Controller
{
    protected $tasks;
    public function __construct(ProductTasks $tasks)
    {
        $this->tasks = $tasks;
    }

    public function addProducts(ProductListingRequests $request)
    {
        $item = $this->tasks->addItem($request->validated());
        return response()->json(['message' => 'Product added successfully', 'item' => $item], 201);
    }

    public function editProduct($id, UpdateProductRequest $updaterequest)
    {
        $update = $this->tasks->updateItem($id, $updaterequest->validated());
        return response()->json(['message' => 'Product updated successfully!', 'updatedItem' => $update]);
    }

    public function getAllProducts()
    {
        $products = $this->tasks->getProducts();
        return response()->json(['message' => 'Products retrieved successfully', 'products' => $products], 200);
    }

    function getProduct($id)
    {
        $product = $this->tasks->getSpecificProduct($id)->pluck('product_image');
        return response()->json(['message' => 'Products retrieved successfully', 'products' => $product], 200);
    }

}
