<?php

namespace App\Http\Controllers;

use App\Http\Requests\OrderRequest;
use App\Servoces\UserProductOrder;
use Illuminate\Http\Request;

class OrderController extends Controller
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
