<?php

namespace App\Servoces;

use App\Interfaces\OrderInterface;
use App\Models\OrdersModel;
use Illuminate\Support\Facades\DB;
use App\Interfaces\ProductViewerInterface;

class UserProductOrder implements ProductViewerInterface, OrderInterface
{

    public function placeOrder(array $orderDetails)
    {
        DB::beginTransaction();

        try {
            $order = OrdersModel::create($orderDetails);

            foreach ($orderDetails as $detail) {
                $order->orderDetails()->create([
                    "order_id" => $detail['order_id'],
                    "product_id" => $detail['product_id'],
                    "quantity" => $detail['quantity'],
                    "item_price" => $detail['item_price'],
                    "subtotal" => $detail['quantity'] * $detail['item_price']
                ]);
            }

            if (strtolower($order->payment_method) === "COD") {
                $order->orderPayment()->create([
                    "order_id" => $order->order_id,
                    "payment_status" => "Pending",
                    "amount_paid" => 0
                ]);

                return response()->json([
                    "message" => "Order placed successfully with Cash on Delivery. Please prepare the payment upon delivery.",
                    "order_id" => $order->order_id
                ], 201);
            }



            DB::commit();
            return $order;
        } catch (\Throwable $th) {
            DB::rollBack();
        }

    }

    public function cancelOrder(int $orderId)
    {
        // Logic for canceling an order
    }

    public function getOrderHistory()
    {

    }

    public function getAllproducts()
    {
        // Logic for Get all products
    }

    public function viewProductDetails(int $id)
    {
        // Logic for viewSpecificProduct
    }
}

