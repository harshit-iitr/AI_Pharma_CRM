<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('exchange_offers', function (Blueprint $table) {
            if (!Schema::hasColumn('exchange_offers', 'berth_number')) {
                $table->string('berth_number', 15)->nullable()->after('current_berth');
            }
            if (!Schema::hasColumn('exchange_offers', 'tte_stamped_at')) {
                $table->timestamp('tte_stamped_at')->nullable()->after('blocked_with_user_id');
            }
            if (!Schema::hasColumn('exchange_offers', 'tte_stamped_by')) {
                $table->unsignedBigInteger('tte_stamped_by')->nullable()->after('tte_stamped_at');
            }
            if (!Schema::hasColumn('exchange_offers', 'tte_signature_data')) {
                $table->text('tte_signature_data')->nullable()->after('tte_stamped_by');
            }
        });
    }

    public function down(): void
    {
        Schema::table('exchange_offers', function (Blueprint $table) {
            $cols = array_filter([
                Schema::hasColumn('exchange_offers', 'berth_number') ? 'berth_number' : null,
                Schema::hasColumn('exchange_offers', 'tte_stamped_at') ? 'tte_stamped_at' : null,
                Schema::hasColumn('exchange_offers', 'tte_stamped_by') ? 'tte_stamped_by' : null,
                Schema::hasColumn('exchange_offers', 'tte_signature_data') ? 'tte_signature_data' : null,
            ]);
            if (!empty($cols)) {
                $table->dropColumn($cols);
            }
        });
    }
};
