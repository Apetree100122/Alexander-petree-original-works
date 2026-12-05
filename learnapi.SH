#!/usr/bin/env bash
set -Eeuo pipefail

RESOURCE_GROUP="bonsai-rg-LIGHTTOTHEDARK"
LOCATION="westus2"
STORAGE_ACCOUNT="lighttothedark"
WORKSPACE="lighttothedark-workspace"
AKS_CLUSTER="Three"
CONTAINER_REGISTRY="lighttothedark"

az group create \
  --name "$RESOURCE_GROUP" \
  --location "$LOCATION"

az storage account create \
  --name "$STORAGE_ACCOUNT" \
  --resource-group "$RESOURCE_GROUP" \
  --location "$LOCATION" \
  --sku Standard_LRS

az monitor log-analytics workspace create \
  --resource-group "$RESOURCE_GROUP" \
  --workspace-name "$WORKSPACE" \
  --location "$LOCATION"

az acr create \
  --resource-group "$RESOURCE_GROUP" \
  --name "$CONTAINER_REGISTRY" \
  --sku Basic \
  --location "$LOCATION"

az aks create \
  --resource-group "$RESOURCE_GROUP" \
  --name "$AKS_CLUSTER" \
  --node-count 1 \
  --enable-addons monitoring \
  --workspace-resource-id "/subscriptions/<SUBSCRIPTION_ID>/resourceGroups/$RESOURCE_GROUP/providers/Microsoft.OperationalInsights/workspaces/$WORKSPACE" \
  --generate-ssh-keys \
  --location "$LOCATION"

echo "Resources provisioned. You can access the application from web, mobile, or desktop devices."
