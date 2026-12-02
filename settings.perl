use strict;
use warnings;

# Generic, non-production settings template. Supply deployment-specific values
# through environment variables or a secret manager; do not commit credentials.

our %SETTINGS = (
    environment => $ENV{APP_ENV} // 'development',
    app => {
        name        => $ENV{APP_NAME} // 'example-app',
        log_level   => $ENV{LOG_LEVEL} // 'info',
        time_zone   => $ENV{APP_TIME_ZONE} // 'UTC',
    },
    azure => {
        subscription_id => $ENV{AZURE_SUBSCRIPTION_ID} // '',
        tenant_id       => $ENV{AZURE_TENANT_ID} // '',
        location        => $ENV{AZURE_LOCATION} // '',
        resource_group  => $ENV{AZURE_RESOURCE_GROUP} // '',
    },
    database => {
        host     => $ENV{DATABASE_HOST} // '',
        name     => $ENV{DATABASE_NAME} // '',
        username => $ENV{DATABASE_USERNAME} // '',
        password => $ENV{DATABASE_PASSWORD} // '',
        tls      => 1,
    },
    network => {
        public_access => 0,
        vnet_name     => $ENV{VNET_NAME} // '',
        app_subnet    => $ENV{APP_SUBNET} // '',
        database_subnet => $ENV{DATABASE_SUBNET} // '',
    },
);

1;
