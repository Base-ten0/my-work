 # Voting Platform Database Setup

This directory contains all the necessary files to set up the database for the voting platform.

## Files Overview

- `create_tables.php` - Creates all database tables with proper relationships
- `config.php` - Database configuration and connection helper
- `setup.php` - Interactive setup script
- `insert_sample_data.php` - Inserts sample data for testing

## Quick Setup

1. **Configure Database Connection**
   Edit `config.php` and update the database credentials:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'voting_platform');
   define('DB_USER', 'root');
   define('DB_PASS', 'your_password');
   ```

2. **Run Setup**
   ```bash
   php setup.php
   ```

3. **Insert Sample Data (Optional)**
   ```bash
   php insert_sample_data.php
   ```

## Database Schema

### Core Tables
- **users** - User accounts (admins, voters, candidates)
- **elections** - Election information
- **candidates** - Candidate details
- **votes** - Vote records

### Supporting Tables
- **audit_logs** - System activity tracking
- **election_results** - Cached election results
- **voter_registrations** - Voter registration for specific elections
- **notifications** - User notifications
- **system_settings** - Platform configuration
- **password_resets** - Password reset tokens
- **election_settings** - Election-specific settings

## Default Admin Account
- **Email:** admin@election.com
- **Password:** admin123

## Test Data
After running `insert_sample_data.php`, you'll have:
- 3 sample elections (National, School, Local)
- 6 candidates across elections
- 5 test voter accounts

## Security Features
- Password hashing with bcrypt
- Unique constraints on emails and usernames
- Foreign key relationships for data integrity
- Audit logging for all changes
- Vote anonymity protection
- IP address and user agent tracking

## Usage in PHP
```php
require_once 'database/config.php';
$pdo = getDBConnection();
// Use $pdo for database operations
