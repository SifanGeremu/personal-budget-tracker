<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            if (!Schema::hasColumn('categories', 'description')) {
                $table->string('description')->nullable();
            }
            if (!Schema::hasColumn('categories', 'color')) {
                $table->string('color')->nullable();
            }
            if (!Schema::hasColumn('categories', 'icon')) {
                $table->string('icon')->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->dropColumn(['description', 'color', 'icon']);
        });
    }
};
