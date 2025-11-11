<?php

namespace App\Servoces;

use App\Interfaces\OrderInterface;
use App\Interfaces\ProductViewerInterface;

class UserProductOrder implements ProductViewerInterface, OrderInterface
{

    public function placeOrder(array $orderDetails)
    {
        // Logic for placing an order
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

