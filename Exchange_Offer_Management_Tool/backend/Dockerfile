FROM php:8.2-cli-alpine

# Install system dependencies & Microsoft ODBC Driver
RUN apk add --no-cache gnupg unixodbc-dev curl bash \
    && curl -O https://download.microsoft.com/download/e/4/e/e4e67866-dffd-428c-aac7-8d28ddafb39b/msodbcsql17_17.10.6.1-1_amd64.apk \
    && apk add --allow-untrusted msodbcsql17_17.10.6.1-1_amd64.apk \
    && rm -f msodbcsql17_17.10.6.1-1_amd64.apk

# Install PHP extensions for SQL Server
RUN apk add --no-cache --virtual .build-deps $PHPIZE_DEPS \
    && pecl install sqlsrv pdo_sqlsrv \
    && docker-php-ext-enable sqlsrv pdo_sqlsrv \
    && docker-php-ext-install bcmath opcache pcntl \
    && apk del .build-deps

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
COPY . .

RUN composer install --no-dev --optimize-autoloader

EXPOSE 8000
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
