<?php

namespace App\Services;

use App\Models\AdminModel;
use App\Interfaces\AuthServices;
use App\Models\UserModel;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AdminAccountServices implements AuthServices
{
    public function login(array $data): ?AdminModel
    {
        if (isset($data['email']) && isset($data['password'])) {
            $userdata = AdminModel::where('email', $data['email'])->first();

            if (!$userdata || !Hash::check($data['password'], $userdata->password)) {
                return null;
            }
            return $userdata;
        }
        return null;
    }

    public function register(array $data)
    {
        $user = AdminModel::create($data);
        if ($user) {
            return $user;
        }
        return null;
    }

    public function Role($role)
    {
        return $role === 'admin';
    }

    public function logout()
    {
        $admin = Auth::user();
        return $admin->tokens()->delete();
    }
}