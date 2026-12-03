<?php

declare(strict_types=1);

test('launch subscriptions are stored once per email and product', function (): void {
    $endpoint = route('launch-interests.store');

    $this->postJson($endpoint, [
        'email' => 'Pessoa@exemplo.test',
        'products' => ['vetorsmart', 'vetorflex'],
    ])->assertNoContent();

    $this->postJson($endpoint, [
        'email' => 'pessoa@exemplo.test',
        'products' => ['vetorsmart'],
    ])->assertNoContent();

    $this->assertDatabaseCount('launch_interests', 2);

    foreach (['vetorsmart', 'vetorflex'] as $product) {
        $this->assertDatabaseHas('launch_interests', [
            'email' => 'pessoa@exemplo.test',
            'product' => $product,
        ]);
    }
});

test('only supported launch products can be subscribed to', function (): void {
    $this->postJson(route('launch-interests.store'), [
        'email' => 'pessoa@exemplo.test',
        'products' => ['vetoros'],
    ])->assertUnprocessable()->assertJsonValidationErrors('products.0');

    $this->assertDatabaseCount('launch_interests', 0);
});
