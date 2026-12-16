# DataXAPI 的 DeepSeek Harness 插件

中文 | [English](README.en.md)

在 DeepSeek Harness（dsh）里直接取抖音、小红书、微信公众号、视频号、微博、B 站、知乎、快手，以及 TikTok、YouTube、X、Instagram 等平台的公开数据：搜内容、看评论、查账号和作品、看热榜、视频转文字。不用部署服务，不用登录这些平台，按次付费。

插件做两件事：

1. 用 dsh 自带的 MCP 客户端连上 DataXAPI 的远程 MCP 服务（`https://api.dataxapi.com/mcp`），模型多出 5 个工具：`mcp__dataxapi__find`、`describe`、`call`、`read_more`、`account`。
2. 带两个技能：
   - `dataxapi-data`：先找接口、先报价，再取数；没有 Key 时教用户怎么开通。
   - `dataxapi-topic-comments`：给一个话题，在抖音、小红书（可加 B 站、微博、知乎）搜内容、取评论，出一份“大家在说什么、夸什么骂什么”的小结，先报最多花多少。

## 安装

```sh
dsh plugin --profile web add @dataxapi/dsh
```

`web` 换成你在用的 profile（如 `tui`）。

## 设置 Key

`find`（按需求找接口）和 `describe`（参数和价格）不用 Key，装好就能用。真正取数的 `call` 要 Key：

1. 到 [dataxapi.com](https://dataxapi.com/?ref=dsh-plugin) 注册，新账户可免费试用最多 333 次调用，不用绑卡；
2. 在控制台建一个 API Key，建议设每日和每月的花费上限；
3. 设成环境变量后启动 dsh：

```sh
export DATAXAPI_API_KEY=你的Key
dsh web
```

Key 只从环境变量读，放在请求头里发给 DataXAPI，不写进配置文件，也不放进网址。改了 Key 要重启 dsh。

## 用起来

直接用中文说要什么，例如：

- “搜一下小红书上最近讲露营装备的笔记，取第一页，先告诉我多少钱”
- “这条抖音视频下面大家在夸什么、骂什么”
- “把这个公众号最近 10 篇文章的标题和链接列出来”
- “看看大家在抖音和小红书上怎么评价某款露营帐篷，每个平台看 3 条视频或笔记的评论”

模型会先用 `find` 和 `describe` 找接口、报价，再用 `call` 取一页。每次调用都在 DataXAPI 控制台的调用记录里，标着 MCP；失败的调用不收费。

## 验证

```sh
npm test
```

检查插件声明、配置和技能格式，并且不带 Key 连一次远程服务：能列出 5 个工具、`find` 能找到接口，不产生费用。

## 链接

- 接口和价格：https://dataxapi.com/?ref=dsh-plugin
- 给 AI 读的说明：https://dataxapi.com/zh/llms.txt
- 问题和建议：https://github.com/data-x-api/dsh-dataxapi/issues ，或写信到 support@dataxapi.com

MIT 许可。
