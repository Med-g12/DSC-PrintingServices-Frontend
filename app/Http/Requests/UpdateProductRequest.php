<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'product_name' => 'sometimes|string|max:255',
            'product_description' => 'nullable|string',
            'product_quantity' => 'sometimes|integer|min:0',
            'product_price' => 'sometimes|numeric|min:0',
            'product_image' => 'nullable|image|max:2048'
        ];
    }
}
