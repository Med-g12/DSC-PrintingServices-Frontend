<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class AdminModel extends Model
{
    /** @use HasFactory<\Database\Factories\AdminModelFactory> */
    use HasFactory, HasApiTokens;

    protected $table = "admin_table";

    protected $primaryKey = 'admin_id';
    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        "address",
        'mobile_number',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
    ];

    // When defining a mutator, the attribute should match the function name
    public function setPasswordAttribute($value)
    {
        return $this->attributes['password'] = bcrypt($value);
    }

}
