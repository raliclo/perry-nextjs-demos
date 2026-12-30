import { createServer } from "node:http";
import { createHash } from "node:crypto";
const server = createServer(async (req, res) => {
  const parts: Buffer[] = [];
  for await (const part of req) parts.push(part as Buffer);
  const body = Buffer.concat(parts);
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ method: req.method, url: req.url, bytes: body.length, sha: createHash("sha256").update(body).digest("hex") }));
});
await new Promise<void>((ready) => server.listen(0, "127.0.0.1", () => ready()));
const base = `http://127.0.0.1:${(server.address() as any).port}`;
for (const size of [0, 10, 300_000]) {
  const answer = await fetch(`${base}/p?size=${size}`, size ? { method: "POST", body: "x".repeat(size) } : {});
  console.log(answer.status, answer.headers.get("content-type"), await answer.text());
}
let same = 0;
for (let i = 0; i < 2000; i++) if ((await (await fetch(`${base}/${i}`)).json()).url === `/${i}`) same++;
console.log("answers", same);
server.close();
