-- ============================================================
-- HIS (Hyper InfoSoft) Database Tables for MariaDB / MySQL
-- Run this in phpMyAdmin on your live database (helpdesk_lara349)
-- ============================================================

-- 1. Organizations
CREATE TABLE IF NOT EXISTS `organizations` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `org_name` VARCHAR(255) NOT NULL,
    `portal_name` VARCHAR(255) NOT NULL,
    `contact_number` VARCHAR(255) NOT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `organizations_portal_name_unique` (`portal_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Personal Access Tokens (Laravel Sanctum)
CREATE TABLE IF NOT EXISTS `personal_access_tokens` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `tokenable_type` VARCHAR(255) NOT NULL,
    `tokenable_id` BIGINT UNSIGNED NOT NULL,
    `name` TEXT NOT NULL,
    `token` VARCHAR(64) NOT NULL,
    `abilities` TEXT NULL,
    `last_used_at` TIMESTAMP NULL DEFAULT NULL,
    `expires_at` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
    KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`, `tokenable_id`),
    KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Dynamic Contents (CMS Website Content)
CREATE TABLE IF NOT EXISTS `dynamic_contents` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `page` VARCHAR(255) NOT NULL,
    `section` VARCHAR(255) NOT NULL,
    `heading` VARCHAR(255) NULL DEFAULT NULL,
    `sub_heading` VARCHAR(255) NULL DEFAULT NULL,
    `para` TEXT NULL,
    `brief` TEXT NULL,
    `short_description` TEXT NULL,
    `detailed_description` LONGTEXT NULL,
    `items` LONGTEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Contact Submissions
CREATE TABLE IF NOT EXISTS `contact_submissions` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `company` VARCHAR(255) NULL DEFAULT NULL,
    `subject` VARCHAR(255) NOT NULL,
    `message` TEXT NOT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Projects
CREATE TABLE IF NOT EXISTS `projects` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `project_url` VARCHAR(255) NULL DEFAULT NULL,
    `category` VARCHAR(255) NULL DEFAULT NULL,
    `image` VARCHAR(255) NULL DEFAULT NULL,
    `status` ENUM('Draft', 'Upcoming', 'Active', 'Completed', 'Archived') NOT NULL DEFAULT 'Draft',
    `visibility` ENUM('Public', 'Logged-in Users', 'Specific Roles', 'Specific Users', 'Private') NOT NULL DEFAULT 'Public',
    `start_date` DATE NULL DEFAULT NULL,
    `end_date` DATE NULL DEFAULT NULL,
    `show_on_website` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `projects_name_unique` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Tasks
CREATE TABLE IF NOT EXISTS `tasks` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `project_id` BIGINT UNSIGNED NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `stage` VARCHAR(255) NOT NULL DEFAULT 'todo',
    `tag` VARCHAR(255) NULL DEFAULT NULL,
    `tag_class` VARCHAR(255) NULL DEFAULT NULL,
    `assignee` VARCHAR(255) NULL DEFAULT NULL,
    `date` VARCHAR(255) NULL DEFAULT NULL,
    `milestone` VARCHAR(255) NULL DEFAULT NULL,
    `task_list` VARCHAR(255) NULL DEFAULT NULL,
    `priority` VARCHAR(255) NOT NULL DEFAULT 'Medium',
    `start_date` VARCHAR(255) NULL DEFAULT NULL,
    `end_date` VARCHAR(255) NULL DEFAULT NULL,
    `progress` INT NOT NULL DEFAULT 0,
    `billable` TINYINT(1) NOT NULL DEFAULT 1,
    `custom_field` VARCHAR(255) NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `tasks_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Time Logs
CREATE TABLE IF NOT EXISTS `time_logs` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `project_id` BIGINT UNSIGNED NOT NULL,
    `task` VARCHAR(255) NOT NULL,
    `duration` VARCHAR(255) NOT NULL,
    `billable` VARCHAR(255) NOT NULL DEFAULT 'Yes',
    `date` VARCHAR(255) NOT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `time_logs_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Chat Messages
CREATE TABLE IF NOT EXISTS `chat_messages` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `project_id` BIGINT UNSIGNED NOT NULL,
    `sender` VARCHAR(255) NOT NULL,
    `time` VARCHAR(255) NOT NULL,
    `message` TEXT NOT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `chat_messages_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Project Authorization Tables
CREATE TABLE IF NOT EXISTS `project_role` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `project_id` BIGINT UNSIGNED NOT NULL,
    `role_id` BIGINT UNSIGNED NOT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `project_role_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE,
    CONSTRAINT `project_role_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `project_user` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `project_id` BIGINT UNSIGNED NOT NULL,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `role` VARCHAR(255) NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `project_user_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE,
    CONSTRAINT `project_user_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `project_role_permissions` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `project_id` BIGINT UNSIGNED NOT NULL,
    `role` VARCHAR(255) NOT NULL,
    `permissions` JSON NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `project_role_permissions_project_id_role_unique` (`project_id`, `role`),
    CONSTRAINT `project_role_permissions_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Products & Inventory Transactions
CREATE TABLE IF NOT EXISTS `products` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `sku` VARCHAR(255) NULL DEFAULT NULL,
    `description` TEXT NULL,
    `price` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `stock_quantity` INT NOT NULL DEFAULT 0,
    `unit` VARCHAR(255) NOT NULL DEFAULT 'pcs',
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `products_sku_unique` (`sku`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `inventory_transactions` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `product_id` BIGINT UNSIGNED NOT NULL,
    `type` ENUM('in', 'out') NOT NULL,
    `quantity` INT NOT NULL,
    `reference_number` VARCHAR(255) NULL DEFAULT NULL,
    `remarks` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `inventory_transactions_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Notes
CREATE TABLE IF NOT EXISTS `notes` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `type` VARCHAR(255) NOT NULL,
    `title` VARCHAR(255) NULL DEFAULT NULL,
    `content` LONGTEXT NULL,
    `items` JSON NULL,
    `mediaUrl` LONGTEXT NULL,
    `color` VARCHAR(255) NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Internship System Tables
CREATE TABLE IF NOT EXISTS `internship_enrollments` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `enrollment_id` VARCHAR(255) NOT NULL,
    `preview_cert_id` VARCHAR(255) NULL DEFAULT NULL,
    `full_name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(50) NOT NULL,
    `college` VARCHAR(255) NOT NULL,
    `degree` VARCHAR(255) NOT NULL,
    `track` VARCHAR(255) NOT NULL,
    `duration` VARCHAR(255) NOT NULL,
    `mode` VARCHAR(255) NOT NULL DEFAULT 'Online',
    `internship_type` VARCHAR(255) NOT NULL DEFAULT 'free',
    `payment_status` VARCHAR(255) NOT NULL DEFAULT 'free',
    `payment_reference` VARCHAR(100) NULL DEFAULT NULL,
    `portfolio_url` VARCHAR(500) NULL DEFAULT NULL,
    `statement` TEXT NULL,
    `status` VARCHAR(255) NOT NULL DEFAULT 'Under Review',
    `admin_notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `internship_enrollments_enrollment_id_unique` (`enrollment_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `internship_materials` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(255) NOT NULL,
    `track` VARCHAR(255) NOT NULL,
    `category` VARCHAR(255) NOT NULL DEFAULT 'Study Material',
    `level` VARCHAR(255) NOT NULL DEFAULT 'Beginner',
    `access_type` VARCHAR(255) NOT NULL DEFAULT 'free',
    `short_description` TEXT NULL,
    `detailed_description` LONGTEXT NULL,
    `resource_url` VARCHAR(1000) NULL DEFAULT NULL,
    `duration` VARCHAR(100) NULL DEFAULT NULL,
    `company_name` VARCHAR(255) NULL DEFAULT NULL,
    `tags` LONGTEXT NULL,
    `is_published` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Training System Tables
CREATE TABLE IF NOT EXISTS `training_courses` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) NOT NULL,
    `category` VARCHAR(255) NOT NULL DEFAULT 'Web & Enterprise',
    `duration` VARCHAR(255) NOT NULL DEFAULT '6 Weeks',
    `fee` INT NOT NULL DEFAULT 2499,
    `original_fee` INT NOT NULL DEFAULT 4999,
    `badge` VARCHAR(255) NULL DEFAULT 'Certified',
    `description` TEXT NULL,
    `skills` LONGTEXT NULL,
    `syllabus` LONGTEXT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `training_courses_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `training_materials` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `course_id` BIGINT UNSIGNED NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `type` VARCHAR(255) NOT NULL DEFAULT 'pdf',
    `file_url` VARCHAR(1000) NULL DEFAULT NULL,
    `file_size` VARCHAR(50) NULL DEFAULT NULL,
    `duration` VARCHAR(50) NULL DEFAULT NULL,
    `is_free` TINYINT(1) NOT NULL DEFAULT 0,
    `description` TEXT NULL,
    `sort_order` INT NOT NULL DEFAULT 0,
    `is_published` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `training_materials_course_id_index` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `training_enrollments` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `enrollment_id` VARCHAR(255) NOT NULL,
    `course_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `course_title` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(50) NOT NULL,
    `college` VARCHAR(255) NULL DEFAULT NULL,
    `degree` VARCHAR(255) NULL DEFAULT NULL,
    `amount` INT NOT NULL DEFAULT 2499,
    `payment_status` VARCHAR(255) NOT NULL DEFAULT 'pending',
    `utr_number` VARCHAR(100) NULL DEFAULT NULL,
    `access_granted` TINYINT(1) NOT NULL DEFAULT 0,
    `status` VARCHAR(255) NOT NULL DEFAULT 'Active',
    `admin_notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `training_enrollments_enrollment_id_unique` (`enrollment_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. Add HIS columns to existing users table (MariaDB)
ALTER TABLE `users`
    ADD COLUMN IF NOT EXISTS `verification_otp` VARCHAR(255) NULL DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS `verification_otp_expires_at` TIMESTAMP NULL DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS `organization_id` BIGINT UNSIGNED NULL DEFAULT NULL;
