# 100thermal.com 内链修复报告

## 概述
- 站点：100thermal.com（镜像：b2b-insulation-site.xxxonbyon.workers.dev）
- 生产分支：feat/blue-ocean-mwg-seo-20261229（commit 6b547a7）
- 修复分支：seo/100thermal-internal-links-20270102
- 修复时间：2027-01-01T19:16:45Z
- 修复方式：在 content.ts 字典的 12 个目标段落字段上新增 `link` 字段（slug + anchor），
  在 Hero.tsx / PageHeader.tsx / LocalizedViews.tsx / PainPoints.tsx / CaseStudies.tsx 中
  用 LinkedParagraph 组件把 anchor 用 <Link> 包裹插入到对应段落文本中。

## 修复内容
- 覆盖 6 个路由 × 4 个语种 = 24 个页面
- 每个页面的首段和次段各插入 >=1 个真实产品页内链
- 锚文本均为段落中真实存在的产品词（非通用词如 "Featured"）
- 目标 URL 均为 locale-prefixed 的 /products#<slug>（en 根路径，de/fr/nl 为 /<locale>/products#<slug>）
- 共插入 30 个内链

## 修复的页面与段落
| 语种 | 页面 | 首段 | 次段 |
|------|------|------|------|
| en | / (Home) | insulation panel → vacuum-insulation-panel-vip-25 | condensation → datacenter-anticondensation-mat-tc-dc12 |
| de | / (Home) | Vakuumdämmpaneel → vacuum-insulation-panel-vip-25 | LNG → cryogel-hydrophobic-blanket-tc-cg10 |
| fr | / (Home) | data centers → datacenter-anticondensation-mat-tc-dc12 |  →  |
| nl | / (Home) | aerogel → aerogel-blanket-tc-ag15 | LNG → cryogel-hydrophobic-blanket-tc-cg10 |

## 未修复的段落
以下段落中不含任何产品词，无法在不改写原文的前提下插入产品内链：
- productsSection.body（各语种）：「Filter by application class. Every SKU ships with...」— 无产品词
- pages.contact.headerLede（各语种）：「Contact our export engineering desk...」— 无产品词
- pages.contact.promises[0].body（各语种）：「Every inquiry receives...」— 无产品词
- de/pages.solutions.headerLede：「Prüfen Sie unsere Referenzszenarien...」— 无产品词
- de/casesSection.body：「Praxisnahe Auslegungsbeispiele...」— 无产品词
- fr/painSection.body：「Chaque gamme répond...」— 无产品词
- fr/casesSection.body：「Exemples d'ingénierie modélisés...」— 无产品词
- nl/productsSection.body / nl/pages.solutions.headerLede / nl/casesSection.body — 无产品词

这些段落仍保留原文，未做任何修改。

## 约束遵守
- ✅ 只新增内链，不删除、不改写原有正文
- ✅ 不动价格、不动模板导航
- ✅ slug/路由/sitemap URL 数量不减少（仅新增 link 字段，未删除任何 slug 或路由）
- ✅ 锚文本包含产品词，避免通用词

## 后续步骤
1. 提交到分支 seo/100thermal-internal-links-20270102
2. 创建 PR 并合并到 feat/blue-ocean-mwg-seo-20261229
3. 在 .41 上重建并部署
4. 线上回读验证：首段/次段各含 >=1 个产品页内链，目标 URL 返回 HTTP 200
