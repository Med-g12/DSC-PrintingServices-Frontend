<?php

namespace App\Interfaces;

interface AdminOrderServices
{

    public function confirmPayment(array $payment, $orderId);
    public function manageCancelledOrders(int $orderId);
}