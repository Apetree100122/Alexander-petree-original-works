// Owner- and publisher-specific metadata lives here, separate from deployment logic.
export const ownerMetadata = Object.freeze({
  owner: "Apetree100122",
  product: "Alexander Petree Original Works",
  repository: "Apetree100122/Alexander-petree-original-works",
});

// Keep tags generic and avoid embedding the phone/email values in the source template;
// verify any marketplace identifiers and support contacts before adding them here.
export const ownerTags = Object.freeze({
  Publisher: ownerMetadata.owner,
  Product: ownerMetadata.product,
  DeploymentModel: "Azure Resource Manager",
});
