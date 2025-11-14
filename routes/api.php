<?php

use Illuminate\Http\Request;
use App\Models\ProductsModel;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AdminModelController;
use App\Http\Controllers\ProductsModelController;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

// FIX THE URL OF LOGIN 

// Admin Routes
Route::post('/account_registration', [AuthController::class, 'AuthRegister']);
Route::post('/account_login', [AuthController::class, 'AuthLogin']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/account_logout', [AuthController::class, 'AuthLogout'])->middleware('auth:sanctum');
    Route::post('/admin_account_registration', [AuthController::class, 'AdminAuthRegister']);
});

//Product Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/add_product', [ProductsModelController::class, 'addProduct']);
    Route::patch('/update_product/{id}', [ProductsModelController::class, 'updateProduct']);    
    Route::delete('/delete_product/{id}', [ProductsModelController::class, 'deleteProduct']);
    Route::get('/getAllProducts', [ProductsModelController::class, 'getAllProducts']);
    Route::get('/getProduct/{id}', [ProductsModelController::class, 'getProduct']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/place_order', [OrderController::class, 'ProductOrder']);
});


// REMOVE UNUSED CLASSES AND FILES
// REFINEMENT OF DECLARED METHODS ESPECIALLY IN THE ADMIN SIDE
// IMPROVE SECURITY MEASURES LIKE RATE LIMITING AND INPUT SANITIZATION
// SEPARATE THE ACCOUNT REGISTRATION OF ADMIN AND USER