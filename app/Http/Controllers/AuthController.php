<?php

namespace App\Http\Controllers;

use App\Http\Requests\AdminRequestForm;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegistrationRequestForm;
use App\Services\AuthenticationServices;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    protected $services;
    public function __construct(AuthenticationServices $services)
    {
        $this->services = $services;
    }

    public function AuthLogin(LoginRequest $loginRequest)
    {
        $fields = $loginRequest->validated();
        return $this->services->login($fields);
    }

    public function AuthRegister(RegistrationRequestForm $registrationRequest)
    {
        $fields = $registrationRequest->validated();
        return $this->services->register($fields);
    }

    // public function AdminAuthRegister(AdminRequestForm $registerAdminRequest)
    // {
    //     $fields = $registerAdminRequest->validated();
    //     return $this->services->register($fields);
    // }

    public function AuthLogout()
    {
        return $this->services->logoutAccount();
    }

}
