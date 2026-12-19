<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // ── Lead Sources ──────────────────────────────────────────────
        if (!Schema::hasTable('lead_sources')) {
            Schema::create('lead_sources', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('color')->default('#6366f1');
                $table->boolean('is_active')->default(true);
                $table->timestamps();
            });
        }

        // ── Lead Categories ───────────────────────────────────────────
        if (!Schema::hasTable('lead_categories')) {
            Schema::create('lead_categories', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('color')->default('#10b981');
                $table->timestamps();
            });
        }

        // ── Customer Groups ────────────────────────────────────────────
        if (!Schema::hasTable('customer_groups')) {
            Schema::create('customer_groups', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->text('description')->nullable();
                $table->timestamps();
            });
        }

        // ── Customer Notes ─────────────────────────────────────────────
        if (!Schema::hasTable('customer_notes')) {
            Schema::create('customer_notes', function (Blueprint $table) {
                $table->id();
                $table->foreignId('customer_id')->constrained('customers')->onDelete('cascade');
                $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
                $table->text('note');
                $table->timestamps();
            });
        }

        // ── Customer Documents ─────────────────────────────────────────
        if (!Schema::hasTable('customer_documents')) {
            Schema::create('customer_documents', function (Blueprint $table) {
                $table->id();
                $table->foreignId('customer_id')->constrained('customers')->onDelete('cascade');
                $table->string('title');
                $table->string('file_path');
                $table->string('file_type')->nullable(); // pdf, image, doc
                $table->foreignId('uploaded_by')->nullable()->constrained('users')->onDelete('set null');
                $table->timestamps();
            });
        }

        // ── Departments ────────────────────────────────────────────────
        if (!Schema::hasTable('departments')) {
            Schema::create('departments', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->text('description')->nullable();
                $table->timestamps();
            });
        }

        // ── Designations ───────────────────────────────────────────────
        if (!Schema::hasTable('designations')) {
            Schema::create('designations', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->foreignId('department_id')->nullable()->constrained('departments')->onDelete('set null');
                $table->timestamps();
            });
        }

        // ── Projects ───────────────────────────────────────────────────
        if (!Schema::hasTable('projects')) {
            Schema::create('projects', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->text('description')->nullable();
                $table->foreignId('customer_id')->nullable()->constrained('customers')->onDelete('set null');
                $table->foreignId('company_id')->nullable()->constrained('companies')->onDelete('set null');
                $table->decimal('budget', 12, 2)->default(0);
                $table->decimal('amount_received', 12, 2)->default(0);
                $table->date('start_date')->nullable();
                $table->date('deadline')->nullable();
                $table->string('status')->default('Planning'); // Planning, Active, On Hold, Completed, Cancelled
                $table->unsignedTinyInteger('progress')->default(0); // 0–100
                $table->string('category')->nullable();
                $table->foreignId('managed_by')->nullable()->constrained('users')->onDelete('set null');
                $table->timestamps();
            });
        }

        // ── Project Members ────────────────────────────────────────────
        if (!Schema::hasTable('project_members')) {
            Schema::create('project_members', function (Blueprint $table) {
                $table->id();
                $table->foreignId('project_id')->constrained('projects')->onDelete('cascade');
                $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
                $table->string('role')->default('Member'); // Manager, Member, Observer
                $table->timestamps();
                $table->unique(['project_id', 'user_id']);
            });
        }

        // ── Project Milestones ─────────────────────────────────────────
        if (!Schema::hasTable('project_milestones')) {
            Schema::create('project_milestones', function (Blueprint $table) {
                $table->id();
                $table->foreignId('project_id')->constrained('projects')->onDelete('cascade');
                $table->string('title');
                $table->text('description')->nullable();
                $table->date('due_date')->nullable();
                $table->string('status')->default('Pending'); // Pending, In Progress, Completed
                $table->timestamps();
            });
        }

        // ── Project Documents ──────────────────────────────────────────
        if (!Schema::hasTable('project_documents')) {
            Schema::create('project_documents', function (Blueprint $table) {
                $table->id();
                $table->foreignId('project_id')->constrained('projects')->onDelete('cascade');
                $table->string('title');
                $table->string('file_path');
                $table->foreignId('uploaded_by')->nullable()->constrained('users')->onDelete('set null');
                $table->timestamps();
            });
        }

        // ── Project Notes ──────────────────────────────────────────────
        if (!Schema::hasTable('project_notes')) {
            Schema::create('project_notes', function (Blueprint $table) {
                $table->id();
                $table->foreignId('project_id')->constrained('projects')->onDelete('cascade');
                $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
                $table->text('note');
                $table->timestamps();
            });
        }

        // ── Quotations ─────────────────────────────────────────────────
        if (!Schema::hasTable('quotations')) {
            Schema::create('quotations', function (Blueprint $table) {
                $table->id();
                $table->string('quotation_number')->unique();
                $table->foreignId('customer_id')->nullable()->constrained('customers')->onDelete('set null');
                $table->foreignId('company_id')->nullable()->constrained('companies')->onDelete('set null');
                $table->json('items'); // [{name, qty, rate, amount}]
                $table->decimal('subtotal', 12, 2)->default(0);
                $table->decimal('tax_percent', 5, 2)->default(0);
                $table->decimal('tax_amount', 12, 2)->default(0);
                $table->decimal('discount', 12, 2)->default(0);
                $table->decimal('total', 12, 2)->default(0);
                $table->string('status')->default('Draft'); // Draft, Sent, Accepted, Rejected
                $table->date('valid_until')->nullable();
                $table->text('notes')->nullable();
                $table->foreignId('created_by')->nullable()->constrained('users')->onDelete('set null');
                $table->timestamps();
            });
        }

        // ── Support Tickets ────────────────────────────────────────────
        if (!Schema::hasTable('support_tickets')) {
            Schema::create('support_tickets', function (Blueprint $table) {
                $table->id();
                $table->string('ticket_number')->unique();
                $table->foreignId('customer_id')->nullable()->constrained('customers')->onDelete('set null');
                $table->string('title');
                $table->text('description');
                $table->string('priority')->default('Medium'); // Low, Medium, High, Critical
                $table->string('status')->default('Open'); // Open, In Progress, Resolved, Closed
                $table->string('category')->default('General'); // Technical, Billing, General, Service
                $table->foreignId('assigned_to')->nullable()->constrained('users')->onDelete('set null');
                $table->timestamp('resolved_at')->nullable();
                $table->timestamps();
            });
        }

        // ── Warranty Records ───────────────────────────────────────────
        if (!Schema::hasTable('warranty_records')) {
            Schema::create('warranty_records', function (Blueprint $table) {
                $table->id();
                $table->foreignId('customer_id')->nullable()->constrained('customers')->onDelete('set null');
                $table->string('product_name');
                $table->string('serial_number')->nullable();
                $table->date('purchase_date')->nullable();
                $table->date('warranty_expiry')->nullable();
                $table->string('status')->default('Active'); // Active, Expired, Claimed
                $table->text('notes')->nullable();
                $table->timestamps();
            });
        }

        // ── AMC Records ────────────────────────────────────────────────
        if (!Schema::hasTable('amc_records')) {
            Schema::create('amc_records', function (Blueprint $table) {
                $table->id();
                $table->foreignId('customer_id')->nullable()->constrained('customers')->onDelete('set null');
                $table->string('service_type');
                $table->date('start_date')->nullable();
                $table->date('end_date')->nullable();
                $table->date('next_service_date')->nullable();
                $table->decimal('amount', 10, 2)->default(0);
                $table->string('status')->default('Active'); // Active, Expired, Renewed
                $table->text('notes')->nullable();
                $table->timestamps();
            });
        }

        // ── Notifications ──────────────────────────────────────────────
        if (!Schema::hasTable('notifications')) {
            Schema::create('notifications', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
                $table->string('type'); // lead, followup, task, project, ticket, system
                $table->string('title');
                $table->text('message');
                $table->boolean('is_read')->default(false);
                $table->string('related_type')->nullable(); // Lead, Customer, Project
                $table->unsignedBigInteger('related_id')->nullable();
                $table->string('action_url')->nullable();
                $table->timestamps();
            });
        }

        // ── Activity Logs ──────────────────────────────────────────────
        if (!Schema::hasTable('activity_logs')) {
            Schema::create('activity_logs', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
                $table->string('action'); // created, updated, deleted, login, logout
                $table->string('model_type')->nullable(); // Lead, Customer, Project
                $table->unsignedBigInteger('model_id')->nullable();
                $table->json('old_data')->nullable();
                $table->json('new_data')->nullable();
                $table->string('description')->nullable();
                $table->string('ip_address')->nullable();
                $table->string('user_agent')->nullable();
                $table->timestamps();
            });
        }

        // ── Login Logs ─────────────────────────────────────────────────
        if (!Schema::hasTable('login_logs')) {
            Schema::create('login_logs', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
                $table->string('email')->nullable();
                $table->string('ip_address')->nullable();
                $table->string('device')->nullable();
                $table->string('browser')->nullable();
                $table->string('status')->default('success'); // success, failed
                $table->timestamp('logged_at')->useCurrent();
                $table->timestamps();
            });
        }

        // ── Add extra fields to leads ──────────────────────────────────
        if (Schema::hasTable('leads')) {
            Schema::table('leads', function (Blueprint $table) {
                if (!Schema::hasColumn('leads', 'notes')) {
                    $table->text('notes')->nullable()->after('lost_reason');
                }
                if (!Schema::hasColumn('leads', 'category')) {
                    $table->string('category')->nullable()->after('notes');
                }
                if (!Schema::hasColumn('leads', 'location')) {
                    $table->string('location')->nullable()->after('category');
                }
                if (!Schema::hasColumn('leads', 'requirements')) {
                    $table->text('requirements')->nullable()->after('location');
                }
                if (!Schema::hasColumn('leads', 'expected_close_date')) {
                    $table->date('expected_close_date')->nullable()->after('requirements');
                }
                if (!Schema::hasColumn('leads', 'lead_value')) {
                    $table->decimal('lead_value', 12, 2)->nullable()->after('expected_close_date');
                }
            });
        }

        // ── Add extra fields to customers ──────────────────────────────
        if (Schema::hasTable('customers')) {
            Schema::table('customers', function (Blueprint $table) {
                if (!Schema::hasColumn('customers', 'group_id')) {
                    $table->foreignId('group_id')->nullable()->constrained('customer_groups')->onDelete('set null');
                }
                if (!Schema::hasColumn('customers', 'pan_number')) {
                    $table->string('pan_number')->nullable();
                }
                if (!Schema::hasColumn('customers', 'website')) {
                    $table->string('website')->nullable();
                }
                if (!Schema::hasColumn('customers', 'alternate_phone')) {
                    $table->string('alternate_phone')->nullable();
                }
            });
        }

        // ── Add dept/designation to users ──────────────────────────────
        if (Schema::hasTable('users')) {
            Schema::table('users', function (Blueprint $table) {
                if (!Schema::hasColumn('users', 'department_id')) {
                    $table->foreignId('department_id')->nullable()->constrained('departments')->onDelete('set null');
                }
                if (!Schema::hasColumn('users', 'designation_id')) {
                    $table->foreignId('designation_id')->nullable()->constrained('designations')->onDelete('set null');
                }
                if (!Schema::hasColumn('users', 'phone')) {
                    $table->string('phone')->nullable();
                }
                if (!Schema::hasColumn('users', 'avatar')) {
                    $table->string('avatar')->nullable();
                }
                if (!Schema::hasColumn('users', 'is_active')) {
                    $table->boolean('is_active')->default(true);
                }
            });
        }
    }

    public function down(): void
    {
        // Remove added columns from users
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeignIdFor(\App\Models\Department::class);
            $table->dropForeignIdFor(\App\Models\Designation::class);
            $table->dropColumn(['phone', 'avatar', 'is_active']);
        });

        Schema::dropIfExists('login_logs');
        Schema::dropIfExists('activity_logs');
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('amc_records');
        Schema::dropIfExists('warranty_records');
        Schema::dropIfExists('support_tickets');
        Schema::dropIfExists('quotations');
        Schema::dropIfExists('project_notes');
        Schema::dropIfExists('project_documents');
        Schema::dropIfExists('project_milestones');
        Schema::dropIfExists('project_members');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('designations');
        Schema::dropIfExists('departments');
        Schema::dropIfExists('customer_documents');
        Schema::dropIfExists('customer_notes');
        Schema::dropIfExists('customer_groups');
        Schema::dropIfExists('lead_categories');
        Schema::dropIfExists('lead_sources');
    }
};
