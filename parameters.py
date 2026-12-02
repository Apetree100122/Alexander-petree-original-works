"""Safe, non-production defaults for the Azure deployment parameters.

Replace placeholder values in your deployment environment. Never commit credentials.
Run this file to print ARM-compatible JSON to stdout.
"""

import json

PARAMETERS = {
    "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentParameters.json#",
    "contentVersion": "1.0.0.0",
    "parameters": {
        "name": {"value": "example-app"},
        "location": {"value": "<AZURE_REGION>"},
        "hostingPlanName": {"value": "<APP_SERVICE_PLAN>"},
        "serverFarmResourceGroup": {"value": "<RESOURCE_GROUP>"},
        "databaseName": {"value": "<DATABASE_NAME>"},
        "ftpsState": {"value": "FtpsOnly"},
        "sku": {"value": "<APP_SERVICE_SKU>"},
        "skuCode": {"value": "<APP_SERVICE_SKU_CODE>"},
        "workerSize": {"value": "<WORKER_SIZE>"},
        "workerSizeId": {"value": "<WORKER_SIZE_ID>"},
        "numberOfWorkers": {"value": 1},
        "linuxFxVersion": {"value": "<RUNTIME_STACK_AND_VERSION>"},
        "storageSizeMB": {"value": 32768},
        "haEnabled": {"value": False},
        "availabilityZone": {"value": "<AVAILABILITY_ZONE_OR_EMPTY>"},
        "backupRetentionDays": {"value": 7},
        "geoRedundantBackup": {"value": False},
        "postgreServerSkuName": {"value": "<POSTGRES_SERVER_SKU>"},
        "serverEdition": {"value": "<POSTGRES_SERVER_EDITION>"},
        "serverName": {"value": "<DATABASE_SERVER_NAME>"},
        "serverUsername": {"value": "<DATABASE_ADMIN_USERNAME>"},
        "serverPassword": {"value": "<SUPPLY_VIA_SECRET_STORE>"},
        "publicNetworkAccess": {"value": "Disabled"},
        "collation": {"value": "en_US.utf8"},
        "charset": {"value": "utf8"},
        "isVnetEnabled": {"value": True},
        "isPrivateEndpointForAppEnabled": {"value": False},
        "vnetName": {"value": "<VNET_NAME>"},
        "privateEndpointSubnet": {"value": "<PRIVATE_ENDPOINT_SUBNET>"},
        "subnetForApp": {"value": "<APP_SUBNET>"},
        "subnetForDb": {"value": "<DATABASE_SUBNET>"},
        "privateEndpointNameForApp": {"value": "<APP_PRIVATE_ENDPOINT_NAME>"},
        "privateEndpointNameForDb": {"value": "<DATABASE_PRIVATE_ENDPOINT_NAME>"},
        "privateEndpointNameForCache": {"value": "<CACHE_PRIVATE_ENDPOINT_NAME>"},
        "privateDnsZoneNameForApp": {"value": "privatelink.azurewebsites.net"},
        "privateDnsZoneNameForDb": {"value": "privatelink.postgres.database.azure.com"},
        "privateDnsZoneNameForCache": {"value": "privatelink.redis.cache.windows.net"},
        "isCacheEnabled": {"value": False},
        "cacheName": {"value": "<CACHE_NAME>"},
    },
}


if __name__ == "__main__":
    print(json.dumps(PARAMETERS, indent=2))
