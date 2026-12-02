import { ownerTags } from "./owner.js";

const p = (name) => `[parameters('${name}')]`;
const rid = (type, ...names) => `[resourceId('${type}', ${names.join(", ")})]`;

export function createAppServiceResources() {
  return [
    {
      type: "Microsoft.Web/serverfarms",
      apiVersion: "2022-03-01",
      name: p("appServicePlanName"),
      location: p("location"),
      kind: "linux",
      tags: { ...ownerTags },
      properties: { reserved: true },
      sku: {
        name: p("appServiceSkuName"),
        tier: p("appServiceSkuTier"),
        capacity: 1,
      },
    },
    {
      type: "Microsoft.Web/sites",
      apiVersion: "2022-03-01",
      name: p("name"),
      location: p("location"),
      kind: "app,linux",
      tags: { ...ownerTags },
      dependsOn: [rid("Microsoft.Web/serverfarms", p("appServicePlanName"))],
      properties: {
        serverFarmId: rid("Microsoft.Web/serverfarms", p("appServicePlanName")),
        httpsOnly: true,
        publicNetworkAccess: "Disabled",
        siteConfig: {
          linuxFxVersion: p("linuxFxVersion"),
          ftpsState: "Disabled",
          vnetRouteAllEnabled: true,
          appSettings: [],
        },
      },
    },
    {
      type: "Microsoft.Web/sites/networkConfig",
      apiVersion: "2022-03-01",
      name: `[format('{0}/virtualNetwork', ${p("name")})]`,
      dependsOn: [
        rid("Microsoft.Web/sites", p("name")),
        rid("Microsoft.Network/virtualNetworks/subnets", p("vnetName"), "app"),
      ],
      properties: {
        subnetResourceId: rid("Microsoft.Network/virtualNetworks/subnets", p("vnetName"), "app"),
        swiftSupported: true,
      },
    },
  ];
}
