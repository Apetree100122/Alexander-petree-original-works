import { ownerTags } from "./owner.js";

const p = (name) => `[parameters('${name}')]`;
const expression = (value) =>
  value.startsWith("[") && value.endsWith("]") ? value.slice(1, -1) : value;
const rid = (type, ...names) =>
  `[resourceId('${type}', ${names.map(expression).join(", ")})]`;

export function createDatabaseResources() {
  return [
    {
      type: "Microsoft.DBforPostgreSQL/flexibleServers",
      apiVersion: "2022-12-01",
      name: p("serverName"),
      location: p("location"),
      tags: { ...ownerTags },
      dependsOn: [
        rid("Microsoft.Network/virtualNetworks", p("vnetName")),
        rid("Microsoft.Network/privateDnsZones", "'private.postgres.database.azure.com'"),
        rid(
          "Microsoft.Network/privateDnsZones/virtualNetworkLinks",
          "'private.postgres.database.azure.com'",
          "'postgres-link'",
        ),
      ],
      sku: { name: p("databaseSkuName"), tier: p("databaseSkuTier") },
      properties: {
        version: "14",
        administratorLogin: p("administratorLogin"),
        administratorLoginPassword: p("administratorPassword"),
        createMode: "Default",
        storage: { storageSizeGB: 32, autoGrow: "Disabled" },
        backup: { backupRetentionDays: 7, geoRedundantBackup: "Disabled" },
        highAvailability: { mode: "Disabled" },
        network: {
          delegatedSubnetResourceId: rid("Microsoft.Network/virtualNetworks/subnets", p("vnetName"), "'database'"),
          privateDnsZoneArmResourceId: rid("Microsoft.Network/privateDnsZones", "'private.postgres.database.azure.com'"),
          publicNetworkAccess: "Disabled",
        },
      },
    },
    {
      type: "Microsoft.DBforPostgreSQL/flexibleServers/databases",
      apiVersion: "2022-12-01",
      name: `[format('{0}/{1}', ${p("serverName")}, ${p("databaseName")})]`,
      dependsOn: [rid("Microsoft.DBforPostgreSQL/flexibleServers", p("serverName"))],
      properties: { charset: "UTF8", collation: "en_US.utf8" },
    },
  ];
}
