<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('image')->nullable();
            $table->enum('status', ['Draft', 'Upcoming', 'Active', 'Completed', 'Archived'])->default('Draft');
            $table->enum('visibility', ['Public', 'Logged-in Users', 'Specific Roles', 'Specific Users', 'Private'])->default('Public');
            $table->date('start_date')->nullable();
            $table->date('end_date')->nullable();
            $table->boolean('show_on_website')->default(true);
            $table->renameColumn('link', 'project_url');
        });
    }

    public function down()
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->renameColumn('project_url', 'link');
            $table->dropColumn([
                'image', 'status', 'visibility', 'start_date', 'end_date', 'show_on_website'
            ]);
        });
    }
};
