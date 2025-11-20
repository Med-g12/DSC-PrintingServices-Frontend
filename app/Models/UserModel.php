<?php

namespace App\Models;

use Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class UserModel extends Model
{
    /** @use HasFactory<\Database\Factories\UserModelFactory> */
    use HasFactory, HasApiTokens;

    protected $table = 'users_table';
    protected $primaryKey = 'user_id';
    protected $fillable = [
        "first_name",
        "middle_name",
        "last_name",
        "address",
        "mobile_number",
        "email",
        "password",
    ];

    protected $hidden = [
        'password',
    ];

    public function setPasswordAttribute($value)
    {
        $this->attributes['password'] = bcrypt($value);
    }

    public function firstName($value)
    {
        $this->attributes['first_name'] = ucfirst($value);
        $this->attributes['middle_name'] = ucfirst($value);
        $this->attributes['last_name'] = ucfirst($value);
    }

    public function order()
    {
        return $this->hasMany(OrdersModel::class, 'user_id', 'user_id');
    }
}
