<?php

namespace App\Http\Controllers;

use App\Http\Requests\PaymentRequest;
use App\Services\AdminOrderManager;
use Illuminate\Http\Request;

class AdminOrderController extends Controller
{
    protected $adminOrderManager;
    public function __construct(AdminOrderManager $adminOrderManager)
    {
        $this->adminOrderManager = $adminOrderManager;
    }

    public function confirmPayment(PaymentRequest $paymentRequest, $orderId)
    {
        return $this->adminOrderManager->confirmPayment($paymentRequest->validated(), $orderId);
    }
}
