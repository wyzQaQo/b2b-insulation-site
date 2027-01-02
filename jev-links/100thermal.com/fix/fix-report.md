# 100thermal.com 内链修复报告

> 更新：2027-01-02（r4 定稿）。本文件为最终版，取代 r2/r3 结论。

## 1. 生产真相源
- GitHub 仓库：`wyzQaQo/b2b-insulation-site`
- 生产分支：`feat/blue-ocean-mwg-seo-20261229`（当前 tip `9c4faa4`，Merge PR #9）
- `main` 停留在 `eb36812`（2026-10-11，比 feat 少 25 个提交，无内链改造），**不是线上**；CI 只在 push `main` 触发，所以 CI 目前对线上无效，见第 8 节。
- 线上部署：Cloudflare Worker `b2b-insulation-site`（`b2b-insulation-site.xxxonbyon.workers.dev`）
- 修复前版本：`9c19a4b1-9525-41a2-9679-bea62989e99c`（commit 6b547a7）
- 修复后线上版本：**`b20f946a-913d-4959-b120-f2371f1bf896`**（2027-01-02T00:11:52Z 部署 100%，由 .41 构建 commit `9c4faa4`）
  - 中间版本 `08e124eb-d1eb-4594-bf01-c6e114dfc44a`（2027-01-01T23:44Z，feat tip `2e3a29b`，不含 r3/r4）已被 b20f946a 取代，线上不再存在。

## 2. 修复方式
- 在 `src/data/content.ts` 的目标段落字段上新增 `link: { slug, anchor }`，`anchor` 必须是该段落原文中已出现的产品词。
- `src/components/shared/LinkedParagraph.tsx`：把 anchor 在段落中首次出现处用 `<Link href={localeHref(locale, '/products#'+slug)}>` 包裹，其余文字原样输出。
- 接入组件：`Hero.tsx`、`PageHeader.tsx`（products/industries/solutions/about/contact 的 lede）、`PainPoints.tsx`、`TechCompare.tsx`、`CaseStudies.tsx`、`Products.tsx`、`LocalizedViews.tsx`（about.whatBody、industries.items[].body、contact.promises[]）。
- contact 页：promises 数组把含产品词的 MOQ 承诺卡前置为第一张卡（页头后第一个正文段落），该页第二段含产品内链；第一段由 `contact.headerLede` 的 `link` 提供（r3/r4 新增）。

## 3. 结果（公网 Worker 回读，版本 b20f946a，2027-01-02T00:13–00:14Z）
- 24 个页面（6 路由 × 4 语种）全部 HTTP 200。
- **24/24 页首段 + 次段都有真实产品内链**；共 **48 条**（首段 24 + 次段 24）。
- 全部链接目标为真实产品页锚点 `/<locale>/products/#<slug>`；回读页面均含对应 `id="<slug>"`，0 条落空。
- 锚文本全部为产品词/产品相关词，无通用词（见第 4 节）。
- 与上一版（d27d846f）逐页文本比对：仅 4 个 contact 页首段各追加一个产品短语（en `— for aerogel blankets, VIP panels or cryogenic valve jackets.`、de `— auch für Aerogelmatten, VIP-Paneele oder Kryogen-Armaturenhauben.`、fr `— matelas aérogel, panneaux VIP ou housses cryogéniques pour vannes.`、nl `— ook voor een aerogeldeken- of VIP-paneelproject.`），其余 20 页逐字一致。
- sitemap：24 条 `<loc>`，与修复前完全一致（`sitemap_before.xml` / `sitemap_after.xml`）。
- 明细：`internal-links-applied.csv`（48 行，http_status 为本次公网回读实测）。

### 首段 / 次段锚文本总表（r4）
| 页面 | 首段锚 → 目标 slug | 次段锚 → 目标 slug |
|---|---|---|
| / | insulation panel → vacuum-insulation-panel-vip-25 | condensation → datacenter-anticondensation-mat-tc-dc12 |
| /products/ | hydrophobic → cryogel-hydrophobic-blanket-tc-cg10 | data center → datacenter-anticondensation-mat-tc-dc12 |
| /industries/ | chilled-water → datacenter-anticondensation-mat-tc-dc12 | jacket → cryo-valve-jacket-tc-cj20 |
| /solutions/ | data center → datacenter-anticondensation-mat-tc-dc12 | condensation → datacenter-anticondensation-mat-tc-dc12 |
| /about/ | bio-based → hemp-fiber-board-hf-50 | aerogel → aerogel-blanket-tc-ag15 |
| /contact/ | **aerogel blankets → aerogel-blanket-tc-ag15**（r4） | aerogel blanket → aerogel-blanket-tc-ag15 |
| /de/ | Vakuumdämmpaneel → vacuum-insulation-panel-vip-25 | LNG → cryogel-hydrophobic-blanket-tc-cg10 |
| /de/products/ | Rechenzentrums → datacenter-anticondensation-mat-tc-dc12 | Rechenzentren → datacenter-anticondensation-mat-tc-dc12 |
| /de/industries/ | Rechenzentrums → datacenter-anticondensation-mat-tc-dc12 | Hydrophobe → cryogel-hydrophobic-blanket-tc-cg10 |
| /de/solutions/ | Rechenzentren → datacenter-anticondensation-mat-tc-dc12 | Taupunktberechnungen → cryogel-hydrophobic-blanket-tc-cg10 |
| /de/about/ | Armaturen → cryo-valve-jacket-tc-cj20 | Aerogel → aerogel-blanket-tc-ag15 |
| /de/contact/ | **Aerogelmatten → aerogel-blanket-tc-ag15**（r4） | Aerogel-Matte → aerogel-blanket-tc-ag15 |
| /fr/ | data centers → datacenter-anticondensation-mat-tc-dc12 | GNL → cryogel-hydrophobic-blanket-tc-cg10 |
| /fr/products/ | hydrophobe → cryogel-hydrophobic-blanket-tc-cg10 | data centers → datacenter-anticondensation-mat-tc-dc12 |
| /fr/industries/ | data center → datacenter-anticondensation-mat-tc-dc12 | vannes → cryo-valve-jacket-tc-cj20 |
| /fr/solutions/ | data centers → datacenter-anticondensation-mat-tc-dc12 | point de rosée → datacenter-anticondensation-mat-tc-dc12 |
| /fr/about/ | matelas → aerogel-blanket-tc-ag15 | aérogel → aerogel-blanket-tc-ag15 |
| /fr/contact/ | **matelas aérogel → aerogel-blanket-tc-ag15**（r4） | matelas aérogel → aerogel-blanket-tc-ag15 |
| /nl/ | aerogel → aerogel-blanket-tc-ag15 | LNG → cryogel-hydrophobic-blanket-tc-cg10 |
| /nl/products/ | VIP → vacuum-insulation-panel-vip-25 | datacentervloeren → datacenter-anticondensation-mat-tc-dc12 |
| /nl/industries/ | LNG → cryogel-hydrophobic-blanket-tc-cg10 | afsluiter → cryo-valve-jacket-tc-cj20 |
| /nl/solutions/ | datacenters → datacenter-anticondensation-mat-tc-dc12 | dauwpuntberekeningen → datacenter-anticondensation-mat-tc-dc12 |
| /nl/about/ | afsluiter → cryo-valve-jacket-tc-cj20 | aerogel → aerogel-blanket-tc-ag15 |
| /nl/contact/ | **aerogeldeken → aerogel-blanket-tc-ag15**（r3） | aerogeldeken → aerogel-blanket-tc-ag15 |

## 4. r3 / r4：contact 首段补链的经过（重要）
- r2 结论：4 个 contact 首段引导语不含产品词，按「锚文本必须是产品词」规则无法插链。
- r3（PR #8）：en 用 `engineering`、de 用 `Direktvertrieb`、fr 用 `export` 做锚（都是原文词），指向 `cryo-valve-jacket-tc-cj20`；nl 首段追加「— ook voor een aerogeldeken- of VIP-paneelproject.」，锚 `aerogeldeken`。
  → 自查发现 en/de/fr 锚是通用词、与 valve-jacket 产品页相关性弱，不符合「锚文本为产品词」标准，**r4 取代之**。
- r4（PR #9，当前线上）：en/de/fr 首段末尾各追加一个产品短语，锚分别取 **aerogel blankets / Aerogelmatten / matelas aérogel**，统一指向 `/products/#aerogel-blanket-tc-ag15`（与次段同一产品）。nl 保持 r3。
- **取舍说明**：为满足「首段必须有真实产品链」+「锚文本是产品词」，4 个 contact 首段各追加了一句产品短语（约 10–14 个词），这是对正文的轻微增补，未改原句、未改价格/产品名/slug。如果 SEO 侧坚持首段原文一字不动，则只能回退到 r3 的通用词锚或首段无链——请 SEO 负责人确认接受当前写法。
- 4 个 contact 页的首段与次段现在都指向同一个产品（aerogel-blanket-tc-ag15）。其余 20 页中另有 5 页（/de/products/、/fr/about/、/solutions/、/fr/solutions/、/nl/solutions/）首段与次段目标相同，这是 r2 既有结果，未在本轮改动。

## 5. 未改动 / remaining
- contact 其余承诺卡（无产品词）、certsSection.body、faqSection.body、roi.body、rfq.body、productsSection.body 等无产品词段落保持原文。
- 9 个产品中本轮只覆盖到 6 个 slug（aerogel-blanket、cryogel-hydrophobic、datacenter-anticondensation-mat、cryo-valve-jacket、vacuum-insulation-panel、hemp-fiber-board）；carbonised-cork-board-cc-30、seps-graphite-eps-se-031、ufh-mushroom-board-mb-20 尚未被首/次段链到（页面文案首/次段未提这些产品）。
- 未动价格、产品名、slug、路由、模板导航。

## 6. PR / 提交 / 部署
| 项 | 值 |
|---|---|
| PR | #1–#6（r2 主体）、#8（r3，已合入 feat）、#9（r4，已合入 feat） |
| feat 当前 tip | `9c4faa4`（Merge PR #9） |
| 线上 Worker 版本 | `b20f946a-913d-4959-b120-f2371f1bf896` |
| 部署 | 2027-01-02T00:06Z 起在 192.168.124.41 `/root/b2b-insulation-site`（分支 `deploy-feat-r4` = feat tip）执行 `opennextjs-cloudflare build` → `wrangler deploy`，DEPLOY_RC=0 |
| 构建 | Next.js 15.5.29 / @opennextjs/cloudflare 1.20.19 / Node v26.5.1 |

## 7. 回读方式、证据与阻塞
- **公网回读成功**：`https://b2b-insulation-site.xxxonbyon.workers.dev` 24 页 + sitemap.xml 全部 HTTP 200（经代理 192.168.124.5:3128，从 .41 发出；00:12Z 起 429 已解除）。快照存于工作区 `snap/r4_live/`（x*.html、links_r4.json）。
- **版本预览 URL 不可用**：`https://b20f946a-…-b2b-insulation-site.xxxonbyon.workers.dev/` 返回 404（19986 B，同 d27d846f/08e124eb）。上一轮能用的预览地址本轮失效，原因未查明；因此本轮回读走公网 Worker 入口。
- **100thermal.com 域名**：DNS NXDOMAIN（curl 000），无法直接访问；线上只有 workers.dev 入口。
- 回读方法：逐页 `curl` 取 HTML → 取前两个 `<p>` → 提取 `<a href="…/products/#slug">` → 与同语种 /products 页的 `id="slug"` 集合比对。

## 8. feat → main 建议（CI 只在 main 触发）
现状：
- `.github/workflows/deploy.yml` 只在 `push: main` 触发（npm install → `npx @opennextjs/cloudflare@latest build` → `wrangler deploy`，用 secrets CLOUDFLARE_API_TOKEN/ACCOUNT_ID）。
- Worker 实际跑的是 feat 分支手动部署的版本；main（`eb36812`，2026-10-11）停在旧代码，不含内链改造和 blue-ocean 改版。**任何人往 main 推提交，CI 会把线上回退到 10 月的旧站**。
- main 未被保护（protected=false），无 open PR。

建议（按优先级）：
1. **立即**：在 GitHub 上保护 `main`，或把 CI 触发分支改为 `feat/blue-ocean-mwg-seo-20261229`（或同时监听两分支），避免误推 main 导致线上回退。这一步改动 CI 配置需用户/SEO 负责人确认。
2. **然后**：开一个 `feat → main` 的 PR（已在本地 `git merge-tree` 预演：**可自动合并，0 冲突**，feat 比 main 多 25 个提交、80+ 文件，含 jev-links 报告目录）。合入 main 后 CI 会自动构建部署一次，部署结果应与本次手动部署等价——但 CI 用 `@latest` OpenNext + Node 22，本地用 1.20.19 + Node 26，且 CI 未加 `--dangerouslyUseUnsupportedNextVersion`；若 CI 因 Next 15.5.29 版本检查失败，需要给 workflow 的 build 步骤补该参数或锁定 OpenNext 版本（需用户确认后再改 workflow）。
3. 在 1、2 完成前，继续按现行方式在 .41 手动构建部署 feat，并把 feat tip 写进变更记录。

不建议：直接把 feat 快进/强推到 main 而不跑一次 CI 验证；或在 main 上 cherry-pick 内链提交（main 缺 blue-ocean 改版，会冲突/丢内容）。

## 9. 约束遵守
- 只新增内链 + 4 句首段产品短语；不改原句、不改价格、产品名、slug、路由、模板导航
- slug / 路由 / sitemap URL 数不减少（24 → 24，loc 完全一致）
- 仅改 `src/data/content.ts`、`src/components/**`、`jev-links/**`（本报告与明细）
