<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('settings', function (Blueprint $row) {
            $row->id();
            $row->string('key')->unique();
            $row->text('value')->nullable();
            $row->timestamps();
        });

        // Seed initial settings
        DB::table('settings')->insert([
            ['key' => 'company_name', 'value' => 'Hyper Info Soft', 'created_at' => now(), 'updated_at' => now()],
            ['key' => 'accent_color', 'value' => '#0d9488', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    public function down()
    {
        Schema::dropIfExists('settings');
    }
};
