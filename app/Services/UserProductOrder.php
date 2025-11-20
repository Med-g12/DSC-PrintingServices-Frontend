<?php

namespace App\Services;

use App\Models\OrdersModel;
use Illuminate\Support\Carbon;
use App\Interfaces\OrderInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use function Symfony\Component\Clock\now;
use App\Interfaces\ProductViewerInterface;

class UserProductOrder implements ProductViewerInterface, OrderInterface
{

    // public function __construct($)

    public function placeOrder(array $orderDetails)
    {
        DB::beginTransaction();

        try {
            $items = $orderDetails['items'];
            unset($orderDetails['items']);


            $orderDetails['order_date'] = Carbon::now()->toDateTimeString();
            $order = OrdersModel::create($orderDetails);

            // dd($order);

            foreach ($items as $item) {
                $order->orderDetails()->create([
                    "order_id" => $order->order_id,
                    "product_id" => $item['product_id'],
                    "quantity" => $item['quantity'],
                    "item_price" => $item['item_price'],
                    "subtotal" => $item['quantity'] * $item['item_price']
                ]);
            }


            if ($orderDetails['payment_method'] === 'COD') {
                DB::commit();
                return response()->json([
                    'message' => 'Order placed successfully. Pay upon delivery',
                    'order_id' => $order->order_id
                ], 201);
            }


            //GCash Payment
            if ($orderDetails['payment_method'] === "GCASH") {

                $chargeData = [
                    "reference_id" => 'order-' . $order->order_id,
                    'amount' => $order->total_price,
                    'currency' => 'PHP',
                    'checkout_method' => 'ONE_TIME_PAYMENT',
                    'channel_code' => 'PH_GCASH',
                    'channel_properties' => [
                        'success_redirect_url' => 'https://your-domain.test/ewallet/success',
                        'failure_redirect_url' => 'https://your-domain.test/ewallet/failed',
                        'mobile_number' => $orderDetails['mobile_number']
                    ],
                    'metadata' => [
                        'order_id' => $order->order_id,
                        'user_id' => $order->user_id
                    ]
                ];
                $response = Http::withHeaders([
                    'Authorization' => 'Basic ' . base64_encode(env('XENDIT_SECRET_KEY') . ':'),
                    "Content-Type" => "application/json"
                ])->post('https://api.xendit.co/ewallets/charges', $chargeData);

                if (!$response->successful()) {
                    throw new \Exception("Failed to create GCash payment. " . $response->body());
                }

                DB::commit();

                return response()->json([
                    "message" => "Redirect user to GCash payment.",
                    "checkout_url" => $response->json()['actions']['desktop_web_checkout_url'],
                    "order_id" => $order->order_id
                ]);
            }


        } catch (\Throwable $th) {
            DB::rollBack();
            return response()->json([
                "message" => "Failed to place order",
                "error" => $th->getMessage()
            ], 500);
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

