import { access, cp, rm } from "node:fs/promises";

process.env.PORTFOLIO_STATIC = "1";
const { createBuilder } = await import("vite");
const builder = await createBuilder();
await builder.buildApp();

const client = new URL("../dist/client/", import.meta.url);
await access(new URL("index.html", client));
const site = new URL("../site/", import.meta.url);
await rm(site, { recursive: true, force: true });
await cp(client, site, { recursive: true });
