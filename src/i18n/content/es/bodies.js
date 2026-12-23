/** Article bodies in this language, by slug. The English sources list is added to each from the shared file. */
import { SOURCES } from "../sources.js";
import a from "./bodies/a.js";
import b from "./bodies/b.js";
import c from "./bodies/c.js";
import d from "./bodies/d.js";

const all = { ...a, ...b, ...c, ...d };
for (const [slug, items] of Object.entries(SOURCES)) if (all[slug]) all[slug] = [...all[slug], { type: "sources", items }];

export default all;
