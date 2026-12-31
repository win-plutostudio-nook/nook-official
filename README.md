# Nook Official

`./` 是 https://nook.plutostudio.win 的 Worker（`nook-site`），提供静态页面和计数下载。`/download/<mac-arm|mac-intel|windows|deb|rpm>` 按 R2 中 `latest.json` 的版本读取安装包，发布新版后无需改动官网。每次从 0 字节开始的 GET 下载在 D1 `nook-site` 的 `downloads` 表记一次（按版本、平台、UTC 日期），续传和 HEAD 不计。页面只显示总数。应用内更新仍走 `nook-updates`，不计入。

```sh
npx wrangler --config wrangler.local.jsonc d1 execute nook-site --remote --file schema.sql
npx wrangler --config wrangler.local.jsonc deploy
npx wrangler --config wrangler.local.jsonc d1 execute nook-site --remote --command "SELECT platform, SUM(count) FROM downloads GROUP BY platform"
```

截图由 `../desktop/release/capture.ts` 用中英两套固定示例数据生成（英文版带 `-en` 后缀）：在相邻的 desktop 仓库运行 `npx tsx release/capture.ts`。脚本自行启动本机临时服务并模拟 AI 回复。可用 `CHROMIUM_PATH` 指定 Chromium，`SHOTS` 指定输出目录，`ONLY=today,ask` 仅重拍部分画面。网站手写字体 `./public/fonts/hand.woff2` 为小赖字体子集。`title.woff2` 是 Excalifont 子集，只含「Nook ¥$€×12」这些字符，修改手写体文字时需重新生成。


发布前将 `wrangler.jsonc` 复制为 `wrangler.local.jsonc`，填写自己的 D1 ID、路由和存储绑定。仅首次部署时初始化数据库。使用 `node --test` 验证下载行为。
