// npm test: the package declares a DSH bundle, the patch names what it should, the skill parses,
// and the remote MCP server answers tools/list and find without a key (network, no charge).
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const MCP = "https://api.dataxapi.com/mcp?ch=dsh-plugin";

test("package.json declares the DSH bundle patch", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  assert.strictEqual(pkg.dsh.bundle.patch, "./cordis.patch.yml");
  assert.ok(fs.existsSync(path.join(root, pkg.dsh.bundle.patch)));
  assert.ok(pkg.keywords.includes("dsh-plugin"));
  for (const f of pkg.files) assert.ok(fs.existsSync(path.join(root, f)), `${f} is listed in files but missing`);
});

test("the patch connects the MCP server and the skill root", () => {
  const patch = fs.readFileSync(path.join(root, "cordis.patch.yml"), "utf8");
  assert.match(patch, /name: '@deepseek-ai\/dsh-mcp-client'/);
  assert.match(patch, /transport: streamable-http/);
  assert.ok(patch.includes(`url: ${MCP}`));
  assert.match(patch, /process\.env\.DATAXAPI_API_KEY/);
  assert.match(patch, /name: '@deepseek-ai\/dsh-skill-filesystem'/);
  assert.match(patch, /resolve\('@dataxapi\/dsh\/package\.json'\)/);
});

for (const name of ["dataxapi-data", "dataxapi-topic-comments"]) {
  test(`the ${name} skill has the frontmatter DSH requires`, () => {
    const text = fs.readFileSync(path.join(root, `skills/${name}/SKILL.md`), "utf8");
    const front = text.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(front, "frontmatter");
    assert.match(front[1], new RegExp(`^name: ${name}$`, "m"));
    assert.match(front[1], /^description: .+/m);
    assert.match(front[1], /^whenToUse: .+/m);
  });
}

async function rpc(session, id, method, params) {
  const res = await fetch(MCP, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", ...(session ? { "mcp-session-id": session } : {}) },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, ...(params ? { params } : {}) }),
  });
  assert.strictEqual(res.status, 200);
  return { session: res.headers.get("mcp-session-id") ?? session, body: await res.json() };
}

test("the remote server lists its tools and finds without a key", async () => {
  const init = await rpc(null, 1, "initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "dsh-dataxapi-test", version: "0" } });
  assert.strictEqual(init.body.result.serverInfo.name, "dataxapi");
  const list = await rpc(init.session, 2, "tools/list");
  const names = list.body.result.tools.map((t) => t.name).sort();
  for (const name of ["account", "call", "describe", "find", "read_more"]) assert.ok(names.includes(name), name);
  const found = await rpc(init.session, 3, "tools/call", { name: "find", arguments: { query: "小红书 笔记评论" } });
  assert.ok(!found.body.result.isError);
  assert.match(found.body.result.content[0].text, /xiaohongshu/);
});
