<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use App\Models\ProductsModel;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminModelController;
use App\Http\Controllers\ProductsModelController;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

// FIX THE URL OF LOGIN 

// Admin Routes
Route::post('/account_registration', [AuthController::class, 'AuthRegister']);
Route::post('/account_login', [AuthController::class, 'AuthLogin']);
Route::post('/account_logout', [AuthController::class, 'AuthLogout'])->middleware('auth:sanctum');

//Product Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/add_product', [ProductsModelController::class, 'addProducts']);
    Route::patch('/update_product/{id}', [ProductsModelController::class, 'editProduct']);
    Route::get('/getAllProducts', [ProductsModelController::class, 'getAllProducts']);
    Route::get('/getProduct/{id}', [ProductsModelController::class, 'getProduct']);
});

// REMOVE UNUSED CLASSES AND FILES
// REFINEMENT OF DECLARED METHODS ESPECIALLY IN THE ADMIN SIDE
// IMPROVE SECURITY MEASURES LIKE RATE LIMITING AND INPUT SANITIZATION
// SEPARATE THE ACCOUNT REGISTRATION OF ADMIN AND USER