<?php

namespace App\Services;

use Hash;
use App\Models\UserModel;
use App\Interfaces\AuthServices;
use Illuminate\Support\Facades\Auth;

class UserAccountServices implements AuthServices
{

    public function login(array $data): ?UserModel
    {
        if (isset($data['email']) && isset($data['password'])) {
            $userdata = UserModel::where('email', $data['email'])->first();

            if (!$userdata || !Hash::check($data['password'], $userdata->password)) {
                return null;
            }
            return $userdata;
        }
        return null;
    }

    public function register(array $data)
    {
        $user = UserModel::create($data);
        if ($user) {
            return $user;
        }
        return null;

    }

    public function Role($role)
    {
        return $role === 'user';
    }


    public function logout()
    {
        $user = Auth::user();
        return $user->tokens()->delete();
    }


}