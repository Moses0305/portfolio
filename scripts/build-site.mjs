import { cp, rm } from "node:fs/promises";

process.env.PORTFOLIO_STATIC = "1";
const { build } = await import("vite");
await build();
const site = new URL("../site/", import.meta.url);
await rm(site, { recursive: true, force: true });
await cp(new URL("../dist/client/", import.meta.url), site, { recursive: true });
