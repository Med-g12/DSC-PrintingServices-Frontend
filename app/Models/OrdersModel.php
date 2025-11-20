<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrdersModel extends Model
{
    protected $table = 'orders_table';
    protected $primaryKey = 'order_id';

    protected $fillable = [
        "discount_id",
        "user_id",
        "courier",
        "order_date",
        "total_price",
        "status",
        "payment_method"
    ];

    public function user()
    {
        return $this->belongsTo(UserModel::class, 'user_id', 'user_id');
    }

    public function orderDetails()
    {
        return $this->hasMany(OrderDetails::class, 'order_id', 'order_id');
    }

    public function orderPayment()
    {
        return $this->hasOne(OrdersPayment::class, 'order_id', 'order_id');
    }
}
