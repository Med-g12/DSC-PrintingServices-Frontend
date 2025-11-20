<?php

namespace App\Http\Controllers;

use App\Http\Requests\OrderRequest;
use App\Http\Requests\PaymentRequest;
use App\Services\UserProductOrder;
use Faker\Provider\ar_EG\Payment;
use Illuminate\Http\Request;

class UserOrderController extends Controller
{
    protected $orderService;
    public function __construct(UserProductOrder $orderService)
    {
        $this->orderService = $orderService;
    }

    public function ProductOrder(OrderRequest $orderRequest)
    {
        return $this->orderService->placeOrder($orderRequest->validated());
    }



}
