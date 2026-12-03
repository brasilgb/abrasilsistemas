<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('launch_interests', function (Blueprint $table): void {
            $table->id();
            $table->string('product', 32);
            $table->string('email', 254);
            $table->timestamps();
            $table->unique(['product', 'email']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('launch_interests');
    }
};
