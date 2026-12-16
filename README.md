# 方孔之间 · 中国货币文化互动展

从战国刀布币到清末机制银元，沿着钱币的轮廓、铭文和图案看中国货币史。展览分为战国、秦、汉、唐、宋、元、明、清八个时期，收录 113 条展品记录。无需注册，静态页面即可浏览展品、对照图片和答题。

![西汉马蹄金展图](dist/client/assets/relic7.jpg)

## 本地浏览

下载并解压仓库后，双击 [dist/client/index.html](dist/client/index.html) 即可浏览。也可在仓库根目录用 Python 3 启动仅供本机访问的静态服务。

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist/client
```

打开 [展览首页](http://127.0.0.1:8000/)。按 Ctrl+C 停止服务。静态部署时，将 `dist/client` 设为站点根目录，保留其中的文件名及相对路径。

## 参观路线

- **历代漫游**　切换时期，点选代表钱币，阅读铸造背景、钱文释读和同时期的其他货币故事。
- **钱币图鉴与对照赏析**　按时期或关键词查找展品。可以并排比较两张明代宝钞，观察面额、钱串数和边框纹饰的关系。
- **主题探访**　了解战国各地的货币。在本地服务运行时，可直接打开[银锭与元宝](http://127.0.0.1:8000/#silver)或[纸钞点读](http://127.0.0.1:8000/#paper)。
- **趣味解谜**　根据实物细节作答，查看答案与解释。
- **AI 导览**　围绕当前展品提问。离线或在线服务不可用时，页面显示本地展签摘录。

## 代码与内容

| 路径 | 用途 |
| --- | --- |
| `dist/client/index.html`、`style.css` | 入口页面和样式 |
| `dist/client/app.js`、`guide.js` | 导航、图鉴、对照、答题与导览对话 |
| `dist/client/collection.js`、`assets/` | 基础展品记录、实物图与背景 |
| `dist/client/stories.js`、`topics.js`、`reader.js` | 朝代故事、专题资料和展品释读 |
| `worker/build.mjs`、`worker/guide.mjs` | 生成服务端展品索引、处理导览请求 |
| `drizzle/0001_guide.sql` | 导览调用次数统计表 |

## 可选的在线导览

浏览展览无需密钥。若要启用实时问答，需另行部署支持 Web 标准 Fetch 接口、静态资源和 D1 兼容数据库的 Worker。Python 静态服务器只提供前端文件。

1. 在仓库根目录运行 `node worker/build.mjs`。脚本使用 Node.js 内置模块，读取展品与页面，检查展品配图，生成 `dist/server/index.js`。修改展品或导览代码后需重新生成。
2. 将生成的文件作为 ES 模块入口，绑定 `ASSETS` 到 `dist/client`，绑定 `DB` 到数据库，执行 `drizzle/0001_guide.sql` 建表。将同源的 `POST /api/guide` 请求交给 Worker。
3. 在托管平台的服务端密钥管理中设置 `DEEPSEEK_API_KEY`。请勿将密钥写入前端、仓库、日志或构建产物。模型名称在 `worker/guide.mjs` 中配置，部署时请确认账号可用的模型。
4. 在线问答会将所选展品资料、问题及最近几轮对话发送给 DeepSeek，可能产生调用费用。当前服务按全站每分钟 18 次、每天 200 次限制请求。请勿提交个人敏感信息，历史细节请对照馆藏说明核实。

## 图像与史料

资料来源包括[中国国家博物馆](https://www.chnmuseum.cn/portals/0/web/zt/202102gdqianbi/)、[上海博物馆](https://www.shanghaimuseum.net/)、[国立历史博物馆](https://collections.culture.tw/nmh_collectionsweb/Collection?GID=MBMLMAMZM7M2)及[大都会艺术博物馆](https://www.metmuseum.org/art/collection/search/46838)等。单件来源请查阅展品详情、图录中的 `source` 字段和专题链接。

上图取自中国国家博物馆《中国古代钱币展》。湖南官钱局银锭的三幅照片由文化部典藏网提供，国立历史博物馆藏，采用 [CC BY 3.0 TW](https://creativecommons.org/licenses/by/3.0/tw/) 许可。其他图片和文献的权利归各自权利人所有，转载、改编前请逐项核对原始授权。
