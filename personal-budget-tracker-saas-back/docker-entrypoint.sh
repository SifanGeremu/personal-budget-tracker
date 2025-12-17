#!/bin/sh

# Exit immediately if a command fails
set -e

# Run migrations
php artisan migrate --force

# Clear caches just in case
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Start Apache in foreground (required for php:apache)
exec apache2-foreground
