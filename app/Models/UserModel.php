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

    protected $table = 'usertable';
    protected $fillable = [
        "first_name",
        "middle_name",
        "last_name",
        "mobile_number",
        "email",
        "password",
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
}
