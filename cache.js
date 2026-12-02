import { ownerTags } from "./owner.js";

const p = (name) => `[parameters('${name}')]`;

export function createCacheResources() {
  return [
    {
      type: "Microsoft.Cache/Redis",
      apiVersion: "2023-08-01",
      name: p("cacheName"),
      location: p("location"),
      tags: { ...ownerTags },
      properties: {
        sku: { name: "Premium", family: "P", capacity: 1 },
        enableNonSslPort: false,
        minimumTlsVersion: "1.2",
        publicNetworkAccess: "Disabled",
        redisConfiguration: {},
      },
    },
  ];
}
