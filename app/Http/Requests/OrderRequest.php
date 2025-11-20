<?php

namespace App\Http\Requests;

use Carbon\Carbon;
use Illuminate\Foundation\Http\FormRequest;

class OrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        if (auth()->check() && auth()->user() instanceof \App\Models\UserModel) {
            return true;
        }
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "discount_id" => "nullable|exists:discounts_table,discount_id",
            "user_id" => "required|exists:users_table,user_id",
            "courier" => "required|string|max:255",
            "total_price" => "required|numeric|min:0",
            "status" => "sometimes|string|max:50",
            "mobile_number" => "required_if:payment_method,GCash|string|max:15",
            "payment_method" => "required|string|max:100",
            "items" => "required|array|min:1",
            "items.*.product_id" => "required|exists:products_table,product_id",
            "items.*.quantity" => "required|integer|min:1",
            "items.*.item_price" => "required|numeric|min:0"
        ];
    }
}
