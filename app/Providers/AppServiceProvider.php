<?php

namespace App\Providers;

use App\Services\SubAdminAccountServices;
use App\Services\UserAccountServices;
use App\Services\AdminAccountServices;
use Illuminate\Support\ServiceProvider;
use App\Services\AuthenticationServices;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->singleton(AuthenticationServices::class, function ($app) {
            return new AuthenticationServices([
                $app->make(UserAccountServices::class),
                $app->make(AdminAccountServices::class),
                $app->make(SubAdminAccountServices::class)
            ]);
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
