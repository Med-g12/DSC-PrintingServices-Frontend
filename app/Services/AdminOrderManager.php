<?php

namespace App\Services;

use App\Interfaces\AdminOrderServices;
use App\Models\OrdersModel;

class AdminOrderManager implements AdminOrderServices
{

    public function confirmPayment(array $payment, $orderId)
    {
        $order = OrdersModel::findOrFail($orderId);

        if ($order->payment_method === "COD" && $order->orderPayment()->doesntExist()) {

            $order->orderPayment()->create($payment);
            $order->status = "Paid";
            $order->update();

            return response()->json([
                'message' => 'COD payment recorded successfully.'
            ], 201);
        }
    }

    public function manageCancelledOrders(int $orderId)
    {
        // Implement order cancellation logic here
    }
}