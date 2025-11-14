<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ProductTasks;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Requests\AddProductRequest;
use App\Http\Requests\ProductListingRequests;
use App\Services\AdminProductMgmt;

class ProductsModelController extends Controller
{


    // DRE NIMO PANG TAWAGON TANAN METHODS BRO NGA NAA SA ADMIN PRODUCTS MANAGEMENT
    // PAG GAMIT UG CONSTRUCTOR NGA MAG TAWAG SA ADMIN PRODUCT MGMT CLASS PARA MATAWAG NIMO TANAN FUNCTIONS
    // TAPOS PAG GAMIT UG REQUEST BRO PARA MA VALIDATE ANG DATA NGA MOSULOD
    // PARA SAD DLI SIYA HUGAW TANAN UG NAG FOLLOW SA SOLID PRINCIPLES
    // MA STUDYHAN NIMO ANG REQUEST SA LARAVEL DOCU.
    // NAA MAN SAD SAMPLE REQUEST NA GIBUHAT NAKO PARA SA REGISTRATION TANAWA NALANG.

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

        // Kung naay image, i-store or i-process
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

    public function getAllproducts(ProductListingRequest $GetAllrequest)
    {
        $products = $this->service->all();
        return response()->json(['data' => $products]);
    }

    public function viewProductDetails($id)
    {
        $product = $this->service->find($id);

        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        return response()->json(['data' => $product]);
    }
}