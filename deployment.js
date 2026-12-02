import { pathToFileURL } from "node:url";
import { createAppServiceResources } from "./app-service.js";
import { createCacheResources } from "./cache.js";
import { createDatabaseResources } from "./database.js";
import { createNetworkingResources } from "./networking.js";

export const template = {
  $schema: "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  contentVersion: "1.0.0.0",
  parameters: {
    location: { type: "string", defaultValue: "[resourceGroup().location]" },
    name: { type: "string" },
    appServicePlanName: { type: "string" },
    appServiceSkuName: { type: "string", defaultValue: "B1" },
    appServiceSkuTier: { type: "string", defaultValue: "Basic" },
    linuxFxVersion: { type: "string", defaultValue: "PYTHON|3.12" },
    serverName: { type: "string" },
    administratorLogin: { type: "string" },
    administratorPassword: { type: "secureString" },
    databaseName: { type: "string", defaultValue: "appdb" },
    databaseSkuName: { type: "string", defaultValue: "Standard_B1ms" },
    databaseSkuTier: { type: "string", defaultValue: "Burstable" },
    cacheName: { type: "string" },
    vnetName: { type: "string" },
  },
  resources: [
    ...createNetworkingResources(),
    ...createDatabaseResources(),
    ...createCacheResources(),
    ...createAppServiceResources(),
  ],
};

// Run `node deployment.js > template.generated.json` to emit a combined ARM template.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(`${JSON.stringify(template, null, 2)}\n`);
}
