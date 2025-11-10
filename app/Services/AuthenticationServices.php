<?php

namespace App\Services;
use App\Interfaces\AuthServices;
use Auth;
class AuthenticationServices
{
    protected $services;

    //Constructor to accept multiple services for different user roles
    public function __construct(array $services)
    {
        $this->services = $services;
    }

    // Implementation of authentication services

    public function login(array $data)
    {
        foreach ($this->services as $service) {
            $account = $service->login($data);
            if ($account) {
                $token = $account->createToken("login_token")->plainTextToken;

                return response()->json([
                    "message" => "Welcome, You are now logged in!",
                    "token" => $token, // Login token for 
                    "user" => [
                        "first_name" => $account->first_name,
                        "last_name" => $account->last_name
                    ]
                ]);
            }
        }
        return response()->json(['message' => 'Invalid credentials'], 401);
    }

    public function register(array $data)
    {
        foreach ($this->services as $service) {
            $account = $service->register($data);
            if ($account) {
                return response()->json(['message' => 'Account successfully registered!'], 200);
            }
        }
        return response()->json(['message' => 'An error occured'], 400);
    }

    public function logoutAccount()
    {
        foreach ($this->services as $service) {
            $service->logout();
            return response()->json(['message' => 'Successfully logged out']);
        }

        return response()->json(['message' => 'An error occured'], 400);
    }
}