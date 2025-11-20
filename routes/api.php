<?php

use Illuminate\Http\Request;
use GlennRaya\Xendivel\Xendivel;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\XenditController;
use App\Http\Controllers\UserOrderController;
use App\Http\Controllers\AdminOrderController;
use App\Http\Controllers\ProductsModelController;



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
    Route::get('/getAllProducts/product/{id}', [ProductsModelController::class, 'viewProductDetails']);
});

//USERS ORDERS ROUTES
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/place_order', [UserOrderController::class, 'ProductOrder']);
});

//Admin Orders Management   
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/confirm_payment/{orderId}', [AdminOrderController::class, 'confirmPayment']);
});


Route::post('/pay-via-ewallet', function (Request $request) {
    $response = Xendivel::payWithEwallet($request)->getResponse();
    return $response;
});

Route::post('/xendit/webhook', [XenditController::class, 'handleEwalletPayment']);


Route::get('/get-ewallet-charge', function (Request $request) {
    $response = Xendivel::getPayment('ewc_3703c7a9-10f2-416f-9c08-5cd000fdeb14', 'ewallet')
        ->getResponse();

    return $response;
});


// TO DO:
// ADD MIDDLEWARE FOR ADMIN ORDERS MANAGEMENT
// MIDDLEWARE ON USERS ORDERS
// TOKEN ABILITIES ON SUB-ADMINS
// PAYMENT CONFIRMATION ROUTE -
// E-WALLET INTEGRATION - BUGS
// SHIPPING API INTEGRATION - fix the integration of pkge.net third party
// ORDER CANCELLATION ROUTE - 
// MESSAGING SYSTEM
// REFACTOR CODE WITH DESIGN PATTERNS AND BEST PRACTICES