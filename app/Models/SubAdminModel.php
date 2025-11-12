<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SubAdminModel extends Model
{
    protected $table = 'sub_admin_table';

    protected $fillable = [
        "first_name",
        "middle_name",
        "last_name",
        "contact_number",
        "email",
        "password",
        "role"
    ];

    protected $hidden = [
        'password',
    ];
}
