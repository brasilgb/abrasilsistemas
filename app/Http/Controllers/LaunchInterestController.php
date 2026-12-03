<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\StoreLaunchInterestRequest;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class LaunchInterestController
{
    public function __invoke(StoreLaunchInterestRequest $request): Response
    {
        $data = $request->validated();
        $email = Str::lower($data['email']);
        $products = $data['products'];
        sort($products);
        $registeredAt = now();

        DB::table('launch_interests')->upsert(
            array_map(static fn (string $product): array => [
                'email' => $email,
                'product' => $product,
                'created_at' => $registeredAt,
                'updated_at' => $registeredAt,
            ], $products),
            ['product', 'email'],
            ['updated_at'],
        );

        return response()->noContent();
    }
}
