<?php

namespace App\Providers;

use App\Services\AuthenticationServices;
use App\Services\UserAccountServices;
use App\Services\AdminAccountServices;
use Illuminate\Support\ServiceProvider;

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
