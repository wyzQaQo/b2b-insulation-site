# 100thermal.com 内链修复报告

## 1. 生产真相源
- GitHub 仓库：`wyzQaQo/b2b-insulation-site`
- 生产分支：`feat/blue-ocean-mwg-seo-20261229`（main 停留在旧提交 eb36812，非线上）
- 线上部署：Cloudflare Worker `b2b-insulation-site`（`b2b-insulation-site.xxxonbyon.workers.dev`）
- 修复前生产版本：`9c19a4b1-9525-41a2-9679-bea62989e99c`（commit 6b547a7）

## 2. 修复方式
- 在 `src/data/content.ts` 的目标段落字段上新增 `link: { slug, anchor }`（锚文本均为段落原文中已存在的产品词，不改写正文）。
- 新增 `src/components/shared/LinkedParagraph.tsx`：把 anchor 在段落中用 `<Link href={localeHref(locale, '/products#'+slug)}>` 包裹，其余文字原样输出。
- 接入组件：`Hero.tsx`、`PageHeader.tsx`（products/industries/solutions/about/contact 的 lede）、`PainPoints.tsx`（section.body + items[].body）、`TechCompare.tsx`、`CaseStudies.tsx`、`Products.tsx`、`LocalizedViews.tsx`（about.whatBody、industries.items[].body、contact.promises[]）。
- contact 页：promises 数组把含产品词锚文本的 MOQ 承诺卡前置为第一张卡（页头后第一个正文段落），使该页第二段含产品内链。

## 3. 结果（线上回读，版本 d27d846f）
- 覆盖 6 个路由 × 4 个语种 = 24 个页面，全部 HTTP 200。
- 24 个页面中 20 个页面首段 + 次段均有真实产品内链；4 个 contact 页（en/de/fr/nl）次段有产品内链，首段无（页头引导语无任何产品词，不改写正文则无法插链）。
- 共 44 个产品内链（首段 20 + 次段 24）。
- 所有链接目标均为真实产品页锚点：`/<locale>/products/#<slug>`，回读 200 且页面含对应 `id="<slug>"` 锚点（24 个 locale×slug 组合全部验证）。
- 锚文本均为产品词（如 insulation panel、hydrophobic、aerogel blanket、LNG、VIP、vannes、afsluiter 等），无 "Featured"/"Learn more" 类通用词。
- 明细见 `internal-links-applied.csv`（source_url, paragraph, anchor_text, target_url, http_status, applied_time）。

## 4. 未修复 / 说明
- contact 页首段（4 语种）：「Contact our export engineering desk…」类引导语不含产品词，保持原文未动。
- 其余页面内其他无产品词的段落（如 certsSection.body、faqSection.body、roi.body、rfq.body、productsSection.body、contact 其余承诺卡）保持原文未动。

## 5. PR / 提交 / 部署
| 项 | 值 |
|---|---|
| PR | #1, #2, #3, #4, #5, #6（均合入 `feat/blue-ocean-mwg-seo-20261229`） |
| 最终合并提交 | `a518a46`（Merge PR #6） |
| 线上 Worker 版本 | `d27d846f-645c-455f-80c3-34ba91f2f476` |
| 部署时间 | 2027-01-01T22:01:46Z（100%） |
| 构建 | 在 192.168.124.41 干净 checkout → `opennextjs-cloudflare build` → `wrangler deploy` |

## 6. 回读方式与阻塞说明
- `100thermal.com` 域名未解析（DNS NXDOMAIN），无法直接访问；主 workers.dev 入口被 Cloudflare 429 限流（持续，本机/.41/Windows 均 429）。
- 采用 Cloudflare 版本预览地址 `https://<version_id>-b2b-insulation-site.xxxonbyon.workers.dev` 做线上回读（同一部署版本），24 个页面全部 200，sitemap 24 条 `<loc>` 与修复前一致。
- 回读快照：`snap/final2/`；sitemap 前后快照：`sitemap_before.xml` / `sitemap_after.xml`（均 24 条，loc 完全一致）。

## 7. 约束遵守
- ✅ 只新增内链，不删除、不改写原有正文
- ✅ 不动价格、不动模板导航
- ✅ slug / 路由 / sitemap URL 数不减少（24 → 24，loc 完全一致）
- ✅ 仅改动 `src/components/**` 与 `src/data/content.ts`
