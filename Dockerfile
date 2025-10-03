FROM serversideup/php:8.4-fpm-nginx

USER root

# Install PHP extensions
RUN docker-php-ext-install bcmath

# Install Node
RUN apt-get update && \
    apt-get install -y curl unixodbc unixodbc-dev && \
    curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && \
    apt-get install -y nodejs

# ---------------------------
# Install Microsoft SQL Server PHP drivers
# ---------------------------
    # RUN curl https://packages.microsoft.com/keys/microsoft.asc | apt-key add - && \
    # curl https://packages.microsoft.com/config/ubuntu/$(lsb_release -rs)/prod.list > /etc/apt/sources.list.d/mssql-release.list && \
    # ACCEPT_EULA=Y apt-get update && \
    # ACCEPT_EULA=Y apt-get install -y msodbcsql18 unixodbc-dev php-pear php-dev build-essential && \
    # pecl install sqlsrv pdo_sqlsrv && \
    # docker-php-ext-enable sqlsrv pdo_sqlsrv

COPY --chown=www-data:www-data . /var/www/html

# Drop back to our unprivileged user
USER www-data

# Install packages
RUN composer install --quiet --no-dev --no-scripts --no-interaction --no-progress --prefer-dist --optimize-autoloader --ignore-platform-reqs

# Install node dependencies
RUN npm set progress=false && \
    npm config set depth 0 && \
    npm install && \
    npm run build && \
    rm -rf node_modules
