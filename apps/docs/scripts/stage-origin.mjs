import { cp, mkdir, rm } from "node:fs/promises";

await rm("out", { recursive: true, force: true });
await mkdir("out", { recursive: true });
await cp("dist", "out/docs", { recursive: true });
await cp("dist/404.html", "out/404.html");
