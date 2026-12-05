import { ownerTags } from "./owner.js";

const p = (name) => `[parameters('${name}')]`;
const expression = (value) =>
  value.startsWith("[") && value.endsWith("]") ? value.slice(1, -1) : value;
const rid = (type, ...names) =>
  `[resourceId('${type}', ${names.map(expression).join(", ")})]`;

export function createNetworkingResources() {
  const zones = [
    "private.postgres.database.azure.com",
    "privatelink.redis.cache.windows.net",
    "privatelink.azurewebsites.net",
  ];
  const resources = [
    {
      type: "Microsoft.Network/virtualNetworks",
      apiVersion: "2023-11-01",
      name: p("vnetName"),
      location: p("location"),
      tags: { ...ownerTags },
      properties: {
        addressSpace: { addressPrefixes: ["10.0.0.0/16"] },
        subnets: [
          {
            name: "app",
            properties: {
              addressPrefix: "10.0.2.0/24",
              delegations: [{ name: "appServiceDelegation", properties: { serviceName: "Microsoft.Web/serverFarms" } }],
              privateEndpointNetworkPolicies: "Disabled",
            },
          },
          {
            name: "database",
            properties: {
              addressPrefix: "10.0.1.0/24",
              delegations: [{ name: "postgresDelegation", properties: { serviceName: "Microsoft.DBforPostgreSQL/flexibleServers" } }],
              privateEndpointNetworkPolicies: "Disabled",
            },
          },
          {
            name: "private-endpoints",
            properties: { addressPrefix: "10.0.3.0/24", privateEndpointNetworkPolicies: "Disabled" },
          },
        ],
      },
    },
    ...zones.map((zone) => ({
      type: "Microsoft.Network/privateDnsZones",
      apiVersion: "2020-06-01",
      name: zone,
      location: "global",
      tags: { ...ownerTags },
    })),
    ...zones.map((zone, index) => ({
      type: "Microsoft.Network/privateDnsZones/virtualNetworkLinks",
      apiVersion: "2020-06-01",
      name: `[format('{0}/{1}', '${zone}', '${["postgres-link", "redis-link", "webapp-link"][index]}')]`,
      location: "global",
      dependsOn: [
        rid("Microsoft.Network/privateDnsZones", `'${zone}'`),
        rid("Microsoft.Network/virtualNetworks", p("vnetName")),
      ],
      properties: {
        registrationEnabled: false,
        virtualNetwork: { id: rid("Microsoft.Network/virtualNetworks", p("vnetName")) },
      },
    })),
    {
      type: "Microsoft.Network/privateEndpoints",
      apiVersion: "2023-11-01",
      name: `[format('{0}-redis-pe', ${p("cacheName")})]`,
      location: p("location"),
      dependsOn: [
        rid("Microsoft.Cache/Redis", p("cacheName")),
        rid("Microsoft.Network/virtualNetworks/subnets", p("vnetName"), "'private-endpoints'"),
      ],
      properties: {
        subnet: { id: rid("Microsoft.Network/virtualNetworks/subnets", p("vnetName"), "'private-endpoints'") },
        privateLinkServiceConnections: [{
          name: "redis-connection",
          properties: {
            privateLinkServiceId: rid("Microsoft.Cache/Redis", p("cacheName")),
            groupIds: ["redisCache"],
          },
        }],
      },
    },
    {
      type: "Microsoft.Network/privateEndpoints/privateDnsZoneGroups",
      apiVersion: "2023-11-01",
      name: `[format('{0}-redis-pe/default', ${p("cacheName")})]`,
      dependsOn: [
        "[resourceId('Microsoft.Network/privateEndpoints', format('{0}-redis-pe', parameters('cacheName')))]",
        rid("Microsoft.Network/privateDnsZones", "'privatelink.redis.cache.windows.net'"),
      ],
      properties: {
        privateDnsZoneConfigs: [{
          name: "redis-zone-config",
          properties: { privateDnsZoneId: rid("Microsoft.Network/privateDnsZones", "'privatelink.redis.cache.windows.net'") },
        }],
      },
    },
    {
      type: "Microsoft.Network/privateEndpoints",
      apiVersion: "2023-11-01",
      name: `[format('{0}-app-pe', ${p("name")})]`,
      location: p("location"),
      dependsOn: [
        rid("Microsoft.Web/sites", p("name")),
        rid("Microsoft.Network/virtualNetworks/subnets", p("vnetName"), "'private-endpoints'"),
      ],
      properties: {
        subnet: { id: rid("Microsoft.Network/virtualNetworks/subnets", p("vnetName"), "'private-endpoints'") },
        privateLinkServiceConnections: [{
          name: "app-connection",
          properties: {
            privateLinkServiceId: rid("Microsoft.Web/sites", p("name")),
            groupIds: ["sites"],
          },
        }],
      },
    },
    {
      type: "Microsoft.Network/privateEndpoints/privateDnsZoneGroups",
      apiVersion: "2023-11-01",
      name: `[format('{0}-app-pe/default', ${p("name")})]`,
      dependsOn: [
        "[resourceId('Microsoft.Network/privateEndpoints', format('{0}-app-pe', parameters('name')))]",
        rid("Microsoft.Network/privateDnsZones", "'privatelink.azurewebsites.net'"),
      ],
      properties: {
        privateDnsZoneConfigs: [{
          name: "webapp-zone-config",
          properties: { privateDnsZoneId: rid("Microsoft.Network/privateDnsZones", "'privatelink.azurewebsites.net'") },
        }],
      },
    },
  ];
  return resources;
}
