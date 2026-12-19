<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Voucher types:
     * cash_receipt    - Cash Receipt Entry (Bill)  [entcr.frm]
     * cash_payment    - Cash Payment Entry (Bill)  [entdr.frm]
     * bank_deposit    - Bank Deposits (Bill)        [entBankDp.frm]
     * bank_withdrawal - Bank Withdrawal (Bill)      [entBankWd.frm]
     * cash_normal     - Cash Entry (Normal)         [entCrDr.frm]
     * bank_normal     - Bank Entry (Normal)         [entBank.frm]
     */
    public function up(): void
    {
        Schema::create('vouchers', function (Blueprint $table) {
            $table->id();

            $table->string('voucher_type', 30); // see above
            $table->integer('voucher_number')->nullable();
            $table->date('voucher_date');

            // Party / Account
            $table->unsignedBigInteger('account_id')->nullable();
            $table->string('account_name', 100)->nullable();

            // Against Bill reference
            $table->string('against_bill_no', 50)->nullable();
            $table->decimal('bill_amount', 15, 2)->default(0);

            // Amounts
            $table->decimal('amount', 15, 2)->default(0);          // Gross receipt/payment
            $table->decimal('discount_percent', 8, 2)->default(0);
            $table->decimal('discount_amount', 15, 2)->default(0);
            $table->decimal('goods_return_amount', 15, 2)->default(0); // Goods Return/Rebate
            $table->decimal('commission_percent', 8, 2)->default(0);
            $table->decimal('commission_amount', 15, 2)->default(0);
            $table->decimal('other_deduction', 15, 2)->default(0);
            $table->decimal('net_amount', 15, 2)->default(0);      // Final net

            // Bank details (for bank_deposit, bank_withdrawal, bank_normal)
            $table->string('bank_name', 100)->nullable();
            $table->string('cheque_number', 50)->nullable();
            $table->date('cheque_date')->nullable();

            // Agent
            $table->string('agent_name', 100)->nullable();
            $table->string('agent_code', 30)->nullable();

            // Narration
            $table->text('narration')->nullable();

            // Company
            $table->unsignedBigInteger('company_id')->default(1);

            $table->timestamps();

            $table->index(['voucher_type', 'voucher_date']);
            $table->foreign('account_id')->references('id')->on('accounts')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vouchers');
    }
};
