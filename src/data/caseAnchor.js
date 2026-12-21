/** Anchor id of a client on /case-studies. Kept free of imports: the API uses it too. */
export const caseAnchor = (client) =>
  `case-${client.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
