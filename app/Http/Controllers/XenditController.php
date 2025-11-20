<?php

namespace App\Http\Controllers;

use App\Models\OrdersModel;
use Illuminate\Http\Request;
use App\Models\OrdersPayment;
use GlennRaya\Xendivel\Xendivel;
use Log;

class XenditController extends Controller
{
    public function handleEwalletPayment(Request $request)
    {
        Log::info('Webhook received:', $request->all());

        $payload = $request->all();
        $data = $payload['data'] ?? null;

        if (!$data) {
            Log::error('Webhook missing data field');
            return response()->json(['error' => 'Invalid payload'], 400);
        }

        $status = $data['status'] ?? null;
        $metadata = $data['metadata'] ?? [];

        $orderId = $metadata['order_id'] ?? null;
        $userId = $metadata['user_id'] ?? null;

        if (!$orderId || !$userId) {
            Log::error('Webhook metadata missing order_id or user_id', $metadata);
            return response()->json(['error' => 'metadata incomplete'], 400);
        }

        if ($status === 'SUCCEEDED') {
            try {
                OrdersPayment::updateOrCreate(
                    ['reference_number' => $data['id']],
                    [
                        'order_id' => $orderId,
                        'user_id' => $userId,
                        'payment_amount' => $data['charge_amount'],
                        'amount_paid' => $data['capture_amount'],
                        'payment_date' => now()
                    ]
                );

                OrdersModel::where('order_id', $orderId)->update(['status' => 'PAID']);

                Log::info('Payment saved for order ID ' . $orderId);
            } catch (\Throwable $e) {
                Log::error('Failed saving payment: ' . $e->getMessage(), $data);
                return response()->json(['error' => 'DB error'], 500);
            }

            return response()->json(['status' => 'ok']);
        }

        return response()->json(['status' => 'ignored']);
    }
}


