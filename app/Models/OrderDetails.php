<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderDetails extends Model
{
    protected $table = "orders_details_table";
    protected $primaryKey = "order_details_id";

    protected $fillable = [
        "order_id",
        "product_id",
        "quantity",
        "item_price",
        "subtotal"
    ];

    public function detailsOrder()
    {
        return $this->belongsTo(OrdersModel::class, 'order_id', 'order_id');
    }
}
