import { ownerTags } from "./owner.js";

const p = (name) => `[parameters('${name}')]`;
const expression = (value) =>
  value.startsWith("[") && value.endsWith("]") ? value.slice(1, -1) : value;
const rid = (type, ...names) =>
  `[resourceId('${type}', ${names.map(expression).join(", ")})]`;
