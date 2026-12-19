-- ============================================================
-- Pharma / CMS Database Tables for MariaDB / MySQL
-- Run this in phpMyAdmin on your live database (helpdesk_lara349)
-- ============================================================

-- 1. Add Pharma/CMS columns to existing users table (MariaDB)
ALTER TABLE `users`
    ADD COLUMN IF NOT EXISTS `role` VARCHAR(255) NOT NULL DEFAULT 'customer',
    ADD COLUMN IF NOT EXISTS `otp` VARCHAR(255) NULL DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS `otp_expires_at` TIMESTAMP NULL DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS `google_id` VARCHAR(255) NULL DEFAULT NULL;

-- 2. CMS Tables (Banners, FAQs, Testimonials, Blogs, Gallery, Settings)
CREATE TABLE IF NOT EXISTS `banners` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(255) NOT NULL,
    `subtitle` VARCHAR(255) NULL DEFAULT NULL,
    `image_path` VARCHAR(255) NULL DEFAULT NULL,
    `button_text` VARCHAR(255) NULL DEFAULT NULL,
    `button_url` VARCHAR(255) NULL DEFAULT NULL,
    `type` VARCHAR(255) NOT NULL DEFAULT 'home',
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `faqs` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `question` TEXT NOT NULL,
    `answer` TEXT NOT NULL,
    `category` VARCHAR(255) NOT NULL DEFAULT 'General',
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `testimonials` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `client_name` VARCHAR(255) NOT NULL,
    `designation` VARCHAR(255) NULL DEFAULT NULL,
    `review` TEXT NOT NULL,
    `rating` TINYINT UNSIGNED NOT NULL DEFAULT 5,
    `image_path` VARCHAR(255) NULL DEFAULT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `blog_categories` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) NOT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `blog_categories_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `blogs` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) NOT NULL,
    `summary` TEXT NULL,
    `content` LONGTEXT NULL,
    `category_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `banner_image` VARCHAR(255) NULL DEFAULT NULL,
    `seo_title` VARCHAR(255) NULL DEFAULT NULL,
    `seo_description` TEXT NULL,
    `status` VARCHAR(255) NOT NULL DEFAULT 'draft',
    `publish_date` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `blogs_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `gallery_albums` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `gallery_items` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `album_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `title` VARCHAR(255) NULL DEFAULT NULL,
    `type` VARCHAR(255) NOT NULL DEFAULT 'image',
    `file_path` VARCHAR(255) NOT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `settings` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `key` VARCHAR(255) NOT NULL,
    `value` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `settings_key_unique` (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Pharma Territory Hierarchy
CREATE TABLE IF NOT EXISTS `pharma_zones` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `description` TEXT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_regions` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `zone_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `rm_user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_areas` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `region_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `asm_user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_territories` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `area_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `mr_user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `description` TEXT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Pharma Doctors, Chemists, Products
CREATE TABLE IF NOT EXISTS `pharma_specialities` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_doctors` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `speciality_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `qualification` VARCHAR(255) NULL DEFAULT NULL,
    `hospital_name` VARCHAR(255) NULL DEFAULT NULL,
    `clinic_name` VARCHAR(255) NULL DEFAULT NULL,
    `address` VARCHAR(255) NULL DEFAULT NULL,
    `city` VARCHAR(255) NULL DEFAULT NULL,
    `state` VARCHAR(255) NULL DEFAULT NULL,
    `pincode` VARCHAR(10) NULL DEFAULT NULL,
    `phone` VARCHAR(20) NULL DEFAULT NULL,
    `email` VARCHAR(255) NULL DEFAULT NULL,
    `category` VARCHAR(255) NOT NULL DEFAULT 'A',
    `visit_frequency` INT NOT NULL DEFAULT 2,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_chemists` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `type` ENUM('retail_chemist', 'stockist', 'super_stockist', 'hospital_pharmacy') NOT NULL DEFAULT 'retail_chemist',
    `drug_license_no` VARCHAR(255) NULL DEFAULT NULL,
    `gst_no` VARCHAR(255) NULL DEFAULT NULL,
    `address` VARCHAR(255) NULL DEFAULT NULL,
    `city` VARCHAR(255) NULL DEFAULT NULL,
    `state` VARCHAR(255) NULL DEFAULT NULL,
    `pincode` VARCHAR(10) NULL DEFAULT NULL,
    `phone` VARCHAR(20) NULL DEFAULT NULL,
    `email` VARCHAR(255) NULL DEFAULT NULL,
    `contact_person` VARCHAR(255) NULL DEFAULT NULL,
    `credit_limit` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    `credit_days` INT NOT NULL DEFAULT 30,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_divisions` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_product_categories` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `code` VARCHAR(255) NULL DEFAULT NULL,
    `segment` VARCHAR(255) NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_products` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `division_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `category_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `name` VARCHAR(255) NOT NULL,
    `brand_name` VARCHAR(255) NULL DEFAULT NULL,
    `generic_name` VARCHAR(255) NULL DEFAULT NULL,
    `composition` VARCHAR(255) NULL DEFAULT NULL,
    `pack_size` VARCHAR(255) NULL DEFAULT NULL,
    `mrp` VARCHAR(255) NULL DEFAULT NULL,
    `ptr` VARCHAR(255) NULL DEFAULT NULL,
    `pts` VARCHAR(255) NULL DEFAULT NULL,
    `unit` VARCHAR(255) NOT NULL DEFAULT 'strips',
    `is_sample` TINYINT(1) NOT NULL DEFAULT 0,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1,
    `description` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Pharma Tour Plans, DCR, Targets, Samples, Agent
CREATE TABLE IF NOT EXISTS `pharma_tour_plans` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `approved_by` BIGINT UNSIGNED NULL DEFAULT NULL,
    `plan_month` INT NOT NULL,
    `plan_year` INT NOT NULL,
    `status` ENUM('draft', 'submitted', 'approved', 'rejected') NOT NULL DEFAULT 'draft',
    `remarks` TEXT NULL,
    `approval_notes` TEXT NULL,
    `submitted_at` TIMESTAMP NULL DEFAULT NULL,
    `approved_at` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_tour_plan_details` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `tour_plan_id` BIGINT UNSIGNED NOT NULL,
    `visit_date` DATE NOT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `area_name` VARCHAR(255) NULL DEFAULT NULL,
    `type` ENUM('hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training') NOT NULL DEFAULT 'hq',
    `planned_doctors` TEXT NULL,
    `planned_chemists` TEXT NULL,
    `notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_dcr` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `tour_plan_detail_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `visit_date` DATE NOT NULL,
    `work_type` ENUM('hq', 'ex_hq', 'out_station', 'joint_work', 'leave', 'holiday', 'training') NOT NULL DEFAULT 'hq',
    `total_doctors_called` INT NOT NULL DEFAULT 0,
    `total_chemists_called` INT NOT NULL DEFAULT 0,
    `total_expense` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `remarks` TEXT NULL,
    `is_submitted` TINYINT(1) NOT NULL DEFAULT 0,
    `submitted_at` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_dcr_doctor_visits` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `dcr_id` BIGINT UNSIGNED NOT NULL,
    `doctor_id` BIGINT UNSIGNED NOT NULL,
    `visit_time` TIME NULL DEFAULT NULL,
    `products_detailed` TEXT NULL,
    `is_new_call` TINYINT(1) NOT NULL DEFAULT 0,
    `feedback` TEXT NULL,
    `next_action` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_dcr_chemist_visits` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `dcr_id` BIGINT UNSIGNED NOT NULL,
    `chemist_id` BIGINT UNSIGNED NOT NULL,
    `order_value` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `products_ordered` TEXT NULL,
    `notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_dcr_expenses` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `dcr_id` BIGINT UNSIGNED NOT NULL,
    `type` ENUM('travel', 'lodging', 'food', 'misc') NOT NULL DEFAULT 'travel',
    `description` VARCHAR(255) NULL DEFAULT NULL,
    `amount` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_targets` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `product_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `division_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `target_month` INT NULL DEFAULT NULL,
    `target_year` INT NOT NULL,
    `period_type` ENUM('monthly', 'yearly') NOT NULL DEFAULT 'monthly',
    `target_value` DECIMAL(14, 2) NOT NULL DEFAULT 0.00,
    `target_units` INT NOT NULL DEFAULT 0,
    `set_by` BIGINT UNSIGNED NULL DEFAULT NULL,
    `notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_achievements` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `product_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `period_month` INT NOT NULL,
    `period_year` INT NOT NULL,
    `achieved_value` DECIMAL(14, 2) NOT NULL DEFAULT 0.00,
    `achieved_units` INT NOT NULL DEFAULT 0,
    `growth_pct` DECIMAL(8, 2) NOT NULL DEFAULT 0.00,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_samples` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `dcr_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `doctor_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `product_id` BIGINT UNSIGNED NOT NULL,
    `quantity` INT NOT NULL,
    `lot_number` VARCHAR(255) NULL DEFAULT NULL,
    `expiry_date` DATE NULL DEFAULT NULL,
    `distributed_on` DATE NOT NULL,
    `notes` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_joint_works` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `asm_id` BIGINT UNSIGNED NOT NULL,
    `mr_id` BIGINT UNSIGNED NOT NULL,
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `work_date` DATE NOT NULL,
    `status` ENUM('planned', 'completed', 'cancelled') NOT NULL DEFAULT 'planned',
    `remarks` TEXT NULL,
    `feedback` TEXT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_user_profiles` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `pharma_role` ENUM('mr', 'asm', 'rm', 'director', 'ceo', 'admin') NOT NULL DEFAULT 'mr',
    `territory_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `area_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `region_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `zone_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `employee_code` VARCHAR(255) NULL DEFAULT NULL,
    `joining_date` DATE NULL DEFAULT NULL,
    `hq_city` VARCHAR(255) NULL DEFAULT NULL,
    `monthly_allowance` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `pharma_user_profiles_user_id_unique` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_prompts` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `category` VARCHAR(60) NOT NULL DEFAULT 'general',
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `prompt_text` TEXT NOT NULL,
    `target_role` VARCHAR(50) NOT NULL DEFAULT 'all',
    `suggested_action` VARCHAR(80) NULL DEFAULT NULL,
    `variables` JSON NULL,
    `is_system` TINYINT(1) NOT NULL DEFAULT 0,
    `is_favorite` TINYINT(1) NOT NULL DEFAULT 0,
    `usage_count` INT NOT NULL DEFAULT 0,
    `tags` VARCHAR(255) NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pharma_agent_messages` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `company_id` BIGINT UNSIGNED NULL DEFAULT NULL,
    `user_id` BIGINT UNSIGNED NOT NULL,
    `session_id` VARCHAR(100) NULL DEFAULT NULL,
    `sender` VARCHAR(20) NOT NULL DEFAULT 'user',
    `message` LONGTEXT NOT NULL,
    `action_type` VARCHAR(80) NULL DEFAULT NULL,
    `action_data` JSON NULL,
    `model_used` VARCHAR(80) NULL DEFAULT NULL,
    `created_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
