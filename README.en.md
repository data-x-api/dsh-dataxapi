# DataXAPI plugin for DeepSeek Harness

[中文](README.md) | English

Public data from Douyin, Xiaohongshu (RedNote), WeChat Official Accounts and Channels, Weibo, Bilibili, Zhihu, Kuaishou, TikTok, YouTube, X, Instagram and more, inside DeepSeek Harness (dsh): search posts, read comments, look up accounts and their posts, trending lists, video transcripts. Nothing to deploy, no platform login, paid per call.

The plugin does two things:

1. Connects DataXAPI's remote MCP server (`https://api.dataxapi.com/mcp`) through dsh's own MCP client, which gives the model five tools: `mcp__dataxapi__find`, `describe`, `call`, `read_more` and `account`.
2. Adds two skills:
   - `dataxapi-data`: find the endpoint and state the price first, then fetch; without a key, tell the user how to get one.
   - `dataxapi-topic-comments`: given a topic, search Douyin and Xiaohongshu (optionally Bilibili, Weibo, Zhihu), pull comments on the top posts and write a summary of what people say, after stating the most it can cost.

## Install

```sh
dsh plugin --profile web add @dataxapi/dsh
```

Use your own profile in place of `web` (e.g. `tui`).

## Key

`find` (which endpoint does this) and `describe` (its parameters and price) need no key. `call`, which fetches data, needs one:

1. Sign up at [dataxapi.com](https://dataxapi.com/?ref=dsh-plugin); the free trial covers up to 333 calls, no card;
2. Create an API key in the console, ideally with a daily and monthly spending limit;
3. Start dsh with the key in the environment:

```sh
export DATAXAPI_API_KEY=your-key
dsh web
```

The key is read from the environment only and sent to DataXAPI in a header, never written to a config file or put in a URL. Restart dsh after changing it.

## Check

```sh
npm test
```

Checks the bundle declaration, the patch and the skill, and connects to the remote server without a key: it lists the five tools and `find` returns endpoints, at no charge.

## Links

- Endpoints and prices: https://dataxapi.com/?ref=dsh-plugin
- Questions: https://github.com/data-x-api/dsh-dataxapi/issues or support@dataxapi.com

MIT licensed.
