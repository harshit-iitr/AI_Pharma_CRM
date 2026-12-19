-- ============================================================================
-- UNIFIED MULTI-CATEGORY SHARING MARKETPLACE
-- Microsoft SQL Server 2022/2025 Database Creation Script
-- ============================================================================

USE [master];
GO

-- 1. Create Database if it does not already exist
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'SharingMarketplaceDB')
BEGIN
    PRINT 'Creating database [SharingMarketplaceDB]...';
    CREATE DATABASE [SharingMarketplaceDB]
    COLLATE Latin1_General_100_CI_AS_SC_UTF8;
    PRINT 'Database [SharingMarketplaceDB] created successfully.';
END
ELSE
BEGIN
    PRINT 'Database [SharingMarketplaceDB] already exists.';
END
GO

-- 2. Configure Database Options for High-Concurrency Web Performance
USE [SharingMarketplaceDB];
GO

-- Enable Read Committed Snapshot Isolation (RCSI) to prevent read locks from blocking writes
ALTER DATABASE [SharingMarketplaceDB] SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;
GO

-- Enable Snapshot Isolation
ALTER DATABASE [SharingMarketplaceDB] SET ALLOW_SNAPSHOT_ISOLATION ON;
GO

-- Configure standard ANSI behaviors
ALTER DATABASE [SharingMarketplaceDB] SET ANSI_NULL_DEFAULT ON;
ALTER DATABASE [SharingMarketplaceDB] SET ANSI_NULLS ON;
ALTER DATABASE [SharingMarketplaceDB] SET ANSI_PADDING ON;
ALTER DATABASE [SharingMarketplaceDB] SET ANSI_WARNINGS ON;
ALTER DATABASE [SharingMarketplaceDB] SET ARITHABORT ON;
ALTER DATABASE [SharingMarketplaceDB] SET CONCAT_NULL_YIELDS_NULL ON;
ALTER DATABASE [SharingMarketplaceDB] SET QUOTED_IDENTIFIER ON;
GO

PRINT 'SQL Server Database SharingMarketplaceDB configuration completed.';
PRINT 'You can now run Laravel migrations: php artisan migrate --seed';
GO
