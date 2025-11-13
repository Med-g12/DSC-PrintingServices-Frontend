<?php

namespace App\Services;

use App\Models\SubAdminModel;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class SubAdminAccountServices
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

    public function logout()
    {
        $admin = Auth::user();
        return $admin->tokens()->delete();
    }
}