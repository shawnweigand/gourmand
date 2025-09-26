FROM serversideup/php:8.3-fpm-nginx

USER root

# Install PHP extensions
RUN docker-php-ext-install bcmath

# Install Microsoft ODBC Driver + tools + PHP SQL Server extensions
RUN apt-get update && apt-get install -y \
        gnupg2 \
        apt-transport-https \
        unixodbc \
        unixodbc-dev \
        libgssapi-krb5-2 \
        curl && \
    curl -sSL https://packages.microsoft.com/keys/microsoft.asc | apt-key add - && \
    curl -sSL https://packages.microsoft.com/config/debian/$(. /etc/os-release; echo $VERSION_ID)/prod.list \
        > /etc/apt/sources.list.d/mssql-release.list && \
    apt-get update && ACCEPT_EULA=Y apt-get install -y \
        msodbcsql18 \
        mssql-tools18 \
        && echo 'export PATH="$PATH:/opt/mssql-tools18/bin"' >> /etc/bash.bashrc && \
    apt-get install -y unixodbc-dev && \
    pecl install sqlsrv pdo_sqlsrv && \
    docker-php-ext-enable sqlsrv pdo_sqlsrv && \
    rm -rf /var/lib/apt/lists/*

# Install Node
RUN apt-get update && \
    apt-get install -y curl && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs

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
