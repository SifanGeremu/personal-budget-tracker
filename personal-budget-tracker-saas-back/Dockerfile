FROM php:8.4-apache

RUN apt-get update && apt-get install -y \
    libpq-dev \
    libzip-dev \
    unzip \
    libicu-dev \
    && docker-php-ext-install pdo_pgsql pgsql zip intl \
    && docker-php-source delete

RUN a2enmod rewrite

ENV APACHE_DOCUMENT_ROOT=/var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

WORKDIR /var/www/html
COPY composer.json composer.lock /var/www/html/


RUN curl -sS https://getcomposer.org/installer |php -- --install-dir=/usr/local/bin --filename=composer

RUN composer install --no-interaction --prefer-dist --optimize-autoloader --no-scripts

COPY . .

RUN chown -R www-data:www-data /var/www/html \
     && chmod -R 755 /var/www/html/storage /var/www/html/bootstrap/cache

# Now, copy the entrypoint script into the image
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

# AFTER copying it, make it executable
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Set the entrypoint for the container
ENTRYPOINT ["docker-entrypoint.sh"]