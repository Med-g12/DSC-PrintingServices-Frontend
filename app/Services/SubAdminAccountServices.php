<?php

namespace App\Services;

use App\Models\SubAdminModel;
use App\Interfaces\AuthServices;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class SubAdminAccountServices implements AuthServices
{
    public function login(array $data): ?SubAdminModel
    {
        if (isset($data['email']) && isset($data['password'])) {
            $userdata = SubAdminModel::where('email', $data['email'])->first();

            if (!$userdata || !Hash::check($data['password'], $userdata->password)) {
                return null;
            }
            return $userdata;
        }
        return null;
    }


    // ONLY THE SUPER ADMIN CAN REGISTER A SUB-ADMIN
    public function register(array $data)
    {
        $user = SubAdminModel::create($data);
        if ($user) {
            return $user;
        }
        return null;
    }

    public function logout()
    {
        $admin = Auth::user();
        return $admin->tokens()->delete();
    }
}