<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreLaunchInterestRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'email' => ['required', 'string', 'email:rfc', 'max:254'],
            'products' => ['required', 'array', 'list', 'min:1', 'max:2'],
            'products.*' => ['required', 'string', 'distinct', Rule::in(['vetorsmart', 'vetorflex'])],
        ];
    }
}
