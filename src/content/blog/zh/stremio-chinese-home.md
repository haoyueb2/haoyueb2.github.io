---
title: 把 Stremio 配成一个好逛的中文影视首页
description: 从 Stremio、Torrentio 和 Real-Debrid 的关系讲起，用 Comet 补充片源、Trakt 提供趋势与观看记录、AIOMetadata 统一中文资料和平台目录，用地区 Top 10 发现热播剧，在 Discover 按类型浏览高分电影与剧集。附配置步骤与踩坑记录。
date: 2026-10-21
tags:
  - Stremio
  - 影音
  - 工具
  - 教程
draft: false
translationKey: stremio-chinese-home
---

这次折腾 Stremio，最初只是想多装几个插件：给已有的 Torrentio + Real-Debrid 增加一个备用片源，再放上 Trakt 趋势和 Netflix、HBO 的目录。

装着装着，问题变成了：为什么详情页是中文，首页却还是英文？为什么“Netflix 热门”不是 Netflix 官方榜？为什么从 Trakt 筛完华语只剩一部？为什么两个亚洲片源插件的 Popular 看起来几乎一样？

最后留下来的方案，比中途那一大堆插件简单得多。**播放、作品资料、内容发现、观看记录，是四件不同的事。先把它们分清楚，配置就容易了。**

**更新于 2026 年 10 月 22 日**：平台首页已换成 Streaming Top 10，增加 Netflix 台湾、韩国、日本剧集榜；移除日韩近一年目录，Discover 只保留新增的 TMDB 高分电影／剧集类型筛选。

本文记录的是 **2026 年 10 月、Stremio Web 与 AIOMetadata v3.6.1 公共实例**的一次实际配置。社区插件、托管实例和界面都可能变化；文中的榜单数量是当时的测试结果，不是长期保证。

## 1. 先交代背景：Stremio、Torrentio、RD 各自干什么

[Stremio](https://www.stremio.com/) 是一个通过插件扩展的媒体中心。它负责展示目录、搜索、播放、收藏以及继续观看，本身不等于某个平台的影视订阅。

常见的 **Stremio + Torrentio + RD** 组合，可以这样理解：

| 部分 | 职责 | 不负责什么 |
| --- | --- | --- |
| Stremio | 影视界面、搜索入口和播放器 | 不包办所有片源 |
| Torrentio | 搜索并返回可选播放资源 | 不负责首页中文介绍和推荐品味 |
| Real-Debrid，简称 RD | 付费的文件解限、远程下载等服务，供兼容插件生成播放链接 | 不是影视版权订阅，也不是推荐系统 |
| Comet | 另一套资源检索插件，可连接同一个 RD 账户 | 不会自动把首页变成中文 |
| Cinemeta / TMDB | 作品名称、介绍、演员、海报、作品编号等资料 | 不等于播放资源 |
| Trakt | 观看记录、评分、列表，以及趋势和推荐数据 | 不提供视频文件 |
| AIOMetadata，简称 AIO | 组织目录，并按设置从 TMDB 等来源提供资料 | 名字里有 AI，不代表每排都是 AI 个性化推荐 |

例如，首页某一排由 Trakt 选出作品，AIO 用 TMDB 补上中文名字和海报；点进去后，Torrentio、Comet 等插件再查找资源，兼容的结果通过 RD 返回链接。**“这部片为什么在首页”和“这部片从哪播放”，可以完全由不同服务决定。**

RD 已缓存的资源，通常可以减少等待远程下载的时间，但不保证每个文件都可播放，也不保证某种画质一定有缓存。缓存检测和展示还取决于插件、实例及上游服务当时的能力。使用者仍需确保有权访问相应内容；RD 付费不等于获得影视观看授权。

如果从零开始，可以先只完成 Stremio + 一个可用片源插件。确认能使用，再增加下面的内容发现配置。不要一上来复制十几个插件。

## 2. 我最后保留的组合

| 用途 | 最终选择 |
| --- | --- |
| 主力和备用资源搜索 | 保留 Torrentio + RD，增加 Comet + 同一个 RD |
| 中文资料和首页目录 | AIOMetadata；电影、剧集资料优先使用 TMDB 中文 |
| 全网趋势与个性化推荐 | 在 AIO 内接入 Trakt |
| 观看活动同步 | Stremio 官方 Trakt 连接，独立于目录插件 |
| 平台热播榜 | AIO Streaming Top 10；Netflix 剧集看台湾、美国、韩国、日本，其他平台保留美国区 |
| 华语内容发现 | AIO 自建华语近30天在播热门，放在剧集栏目最后 |
| Discover 大库浏览 | AIO 的 TMDB 高分剧集和高分电影，可按类型筛选，只在 Discover 显示 |
| 字幕与其他已工作的功能 | 保留原配置 |

我也保留了 Yastream、Yukistreams 作为亚洲片源补充，但它们的原站目录没有留在首页。它们不是搭建中文首页的必需品，可以等遇到主力片源覆盖不到的作品时再考虑。

这次没有为 AIO、Trakt 或 MDBList 购买会员，也没有自建服务器。AIO 使用的是 [ElfHosted 公共实例](https://aiometadata.elfhosted.com/)。公共实例与付费独享托管、自托管是不同选择；日常使用需要接受公共服务的缓存、限流及可用性变化。

## 3. 先稳住播放：保留 Torrentio，再加 Comet

如果已有能工作的 Torrentio + RD，**先保留它，不要为了新增 Comet 删除或覆盖原安装**。两个资源插件可以并存。

配置参考入口：[Torrentio 配置页](https://torrentio.strem.fun/configure)、[Comet 项目](https://github.com/g0ldyy/comet)。Comet 项目与具体托管实例不是一回事，选择实例时要核对其维护情况和设置界面，不要随便把 RD Key 填进陌生镜像。

我的配置方向是：

1. 在 Comet 选择 Real-Debrid，使用自己的 RD 凭据，无需为了这一步额外购买 TorBox。
2. 在实例支持时开启仅展示已缓存结果。
3. 优先保留 2160p / 4K、1080p，也保留 720p 作为覆盖补充；实际可按网络和设备能力调整。
4. 排除 CAM、TS 等低质量版本。不要把“TS 枪版”和正常视频容器、编码名称混为一谈，按配置页的质量选项操作。
5. 安装为另一个插件，再用同一部已知作品检查两家返回的资源。

配置页如果只提供 `stremio://` 安装按钮，浏览器会尝试打开本地 App。可以找它的 **Copy Link / manifest URL**，再从 Stremio Web 的插件安装入口粘贴链接；不同版本入口名称可能不同。

配置能在 Web 完成，不代表浏览器能播放任意视频编码或原始 torrent 链接。遇到浏览器不支持的媒体格式，先对比本地 Stremio 客户端，不要只靠继续安装片源插件解决。

**带配置的安装链接可能包含凭据，不能当普通分享链接发到群里。** 本文不提供可直接导入的个人配置包，也不公开备份 JSON。

## 4. 中文化：为什么“点进去中文”还不够

这次最容易绕晕的地方，就是中文化其实分两层：

- **目录返回的资料**：首页和 Discover 中的名字、海报。
- **详情返回的资料**：点进作品后的简介、演员、分集等。

我们最初只调整了 TMDB 详情资料。结果就是：点进去中文，首页还是英文。原因并不是 Comet 不支持中文，而是首页那一排仍由另一个目录插件返回英文资料。

后来把目录和中文资料统一到 AIO，才把这两层一起处理。

### 在 AIO 里怎么设置

打开 [AIOMetadata 公共配置页](https://aiometadata.elfhosted.com/configure/)，先建立自己的配置，再依次检查：

1. **General**：资料语言选择 `Chinese (China)`。这里选的是界面内容的资料语言，不是平台片库地区。
2. **Meta Providers**：电影、剧集选择 TMDB 作为资料来源。动漫可以保留适合自己的独立来源，不需要一起强改。
3. **Art Providers**：选择所需海报来源，并确认语言设置。没有对应中文图片时，仍可能回退到其他语言。
4. **Catalogs**：在 AIO 内添加接下来要用的 Trakt、平台和自定义目录。
5. 保存配置并安装。妥善保管配置 UUID 和自己设置的管理密码。

普通影视目录不需要因为插件名带 AI，就额外购买 AI 模型服务。也不要开启 **Catalog Mode Only** 后又期待它提供详情资料：我们这套方案需要 AIO 同时负责目录和元数据。

Cinemeta 是 Stremio 自带的重要资料插件，这次保留了它。调整 AIO 与 Cinemeta 的顺序，可以影响支持同一作品编号时客户端的资料请求行为，但不要把它理解为“永远保证 AIO 第一、Cinemeta 自动兜底”的统一规则。不同客户端、编号和缓存可能影响结果，最后仍要实际打开作品验证。

Library 是收藏／加入资料库的内容，不能简单理解成“所有看过的片”。它和 Continue Watching 中的旧条目，也可能保留此前保存的英文资料。新目录变中文，不代表这些旧记录会全部即时重写。

![AIO 自建华语目录在 Discover 中显示中文名称、海报与简介](/images/stremio-chinese-home/chinese-catalog.png)

*目录里的名字、海报和详情是不同的数据环节。图中是这次配置后的实际效果，并不保证每一部作品都有完整中文资料。*

## 5. Trakt：目录授权和观看同步，要分别完成

在 AIO 的 **Catalogs → Trakt Integration** 中连接自己的 Trakt 账号，然后启用需要的目录。我优先放：

- Trending Shows / 趋势剧集。
- Personalized Recommendations / 个性化剧集推荐。
- Trending Movies / 趋势电影。
- 个性化电影推荐，放在后面。

Trending 用于发现当前有关注度的作品；Popular 更偏累计人气；Most Watched 指定时段内的观看统计；个性化推荐则面向自己的账号。它们不是同一种排序，也不需要全部打开。

**连接 AIO 的 Trakt，只是让 AIO 能读取相关数据，不等于 Stremio 已经开始同步观看活动。**

还要到 Stremio 的账户／设置中找到官方 Trakt Scrobbling 连接，完成授权。授权时核对应用名称：一次是 Stremio，一次是所用的 AIO 实例，目的不同。[Stremio 官方说明](https://blog.stremio.com/stremio-tech-update-28-trakt-scrobbling-2-way-sync-more/)介绍了播放事件同步与历史导入的区别。

设置后，正常观看一集，再去 Trakt 检查是否出现对应记录；不要为了测试给自己批量标记“看过”。片名、季集匹配以及客户端播放事件都可能影响同步。个性化推荐也需要真实的历史、评分等信号，新账号可能结果很少，电影推荐甚至可能暂时为空。

Watchlist 按需要开即可。**推荐页不是越长越好。** 我没有为了“看起来完整”再堆一组高度重复的 Popular 和 Most Watched。

## 6. Netflix、HBO 等平台：先弄清楚接入的是什么

在首页看到一排“Netflix”，不代表拿到了 Netflix 官方的播放量榜。

| 目录形式 | 实际含义 |
| --- | --- |
| 平台片库 + TMDB 热度 | 指定地区、指定平台可看的作品，再按 TMDB 热度排列 |
| AIO Streaming Top 10 | 通过 FlixPatrol 的数据接入平台每日前十，不是 Netflix 官方周榜 |
| Netflix 官方周榜 | Netflix 自己公布的每周观看数据，覆盖其平台 |

Netflix 官方数据可以在 [Tudum Top 10](https://www.netflix.com/tudum/top10/tv-non-english) 查看。全球非英语榜不等于韩剧榜；韩国地区榜也不等于全部由韩国制作的作品。

我最初使用的是第一种，后来发现它更适合“这个平台有什么可看”，不完全符合我想看“当地最近在热播什么”的目的。**最终把首页平台栏目换成了 AIO 的 Streaming Top 10。**

FlixPatrol 汇集各地区、各平台的榜单，AIO 再把其中的作品匹配成可浏览的目录。这比“平台片库按 TMDB 热度排序”更接近地区热播榜，但它不是直接接入平台后台观看量，也不能把它当成 Netflix 官方每周观看小时数或观看次数榜。[FlixPatrol Top 10](https://flixpatrol.com/top10/)

### 这次保留的平台和地区

| 平台 | 剧集 Top 10 | 电影 Top 10 |
| --- | --- | --- |
| Netflix | 台湾 → 美国 → 韩国 → 日本，各一排 | 美国 |
| HBO Max | 美国 | 美国 |
| Prime Video | 美国 | 美国 |
| Apple TV+ | 美国 | 暂不开 |
| Hulu | 美国 | 暂不开 |

地区不同可以同时存在，不需要为了加韩国榜把美国榜替换掉。台湾榜放在 Netflix 的第一排，便于发现台剧和亚洲内容；韩、日榜在这次测试中也呈现出明显的地方特色。**“韩国地区热播”仍不等于“只收韩国制作的剧”**，美国剧或其他地区作品也可能上榜。

这是符合我看剧习惯的取舍，不是平台地位排行榜，也不是用榜单证明哪个平台在当地市场占有率最高。中文资料语言与榜单地区分开设置，地区选择也不会改变播放资源的访问权限。

### 在 AIO 中添加 Streaming Top 10

1. 在 Catalogs 的添加目录入口找到 **Streaming Top 10 / FlixPatrol**，与普通 Streaming 平台片库区分开。
2. 选择平台、国家／地区，以及当时可用的 Movies 或 TV Shows 栏目。
3. 为栏目写上平台和地区，例如“Netflix · 韩国热播剧集 Top 10”，开启首页显示。
4. 检查返回内容，再停用对应的旧 TMDB 平台热度目录，避免同一平台重复出现两套榜单。
5. 保存配置并更新 Stremio 的目录清单，然后验证首页。

Top 10 是来源栏目的名称，不保证客户端永远能显示十张海报。上游榜单缺项、作品编号匹配、缓存或暂时不可用，都可能让一排少于十部，甚至为空；也不要把当天看到的旧快照说成实时榜。

![Netflix 台湾剧集 Top 10 的中文首页效果](/images/stremio-chinese-home/netflix-taiwan.png)

*这里按地区热播榜选作品，再用中文资料展示；它没有限定作品的制作国家。*

## 7. 华语与日韩：从地区片库中选热门，不是从全站榜里捞剩下的

这是整次折腾最值得记下来的一课。

我们试过用 MDBList 的 Trakt Trending 来源，再筛华语或日韩。那次读取到的来源集合有 250 部，筛出大陆／香港／台湾、排除动画后只剩 1 部；日本／韩国合计 5 部。

这不能证明 Trakt 只收录了这么少的亚洲剧。它只说明 **从那份全站趋势集合再筛地区，覆盖率不足**。等待 MDBList 首次生成完成，也只会生成这些命中的作品，不会凭空扩充片库。

华语目录因此改为：**先确定地区片库，再按热度排列。** 日韩内容则在后续改用平台地区 Top 10。

### 华语：近30天在播热门

在 AIO 的 TMDB 自定义目录中设置：

- 类型：Series。
- Origin Countries：China、Hong Kong、Taiwan，使用 OR／任一匹配。
- **不要求必须属于 Drama／剧情类**，避免漏掉分类不全的喜剧、悬疑等作品。
- 排除动画、真人秀、脱口秀。
- Released Only 开启。
- **Episode Air Date → Last 30 Days**。
- 按热度从高到低排序。

“近30天在播”指这段时间有集数播出，不是要求整部剧首次开播于最近30天。大陆、香港、台湾出品也不严格等于所有中文语言作品，合拍片和资料归属仍可能产生边界情况。

### 日韩目录为什么最后去掉了

中途也做过“日韩近一年热门剧集”：先限定日本、韩国片库，再筛近一年有集数播出的作品，按 TMDB 热度排序。它比从全站 Trending 再筛地区更容易获得足够内容，但仍然是一套筛选规则，不是当地观众观看量榜，分类资料不准时还会混入不想看的节目。

换成 Netflix 韩国、日本地区 Top 10 后，这排带来的增量有限，所以最终移除。华语近30天在播热门则保留，用来补充平台榜之外的大陆、香港、台湾剧集，并放在所有剧集栏目的最后。

### 可复用的目录规则

可以下载 [AIO 中文内容发现目录规则](/presets/stremio-chinese-discovery.json)，在 **Catalogs → Import Setup → Upload File** 中导入。保持 **Merge** 模式，预览应显示 **14 个目录**：11 个平台 Top 10、1 个华语在播目录，以及仅在 Discover 显示的 TMDB 高分电影和剧集。

这份规则已随本文更新，不再包含旧的 TMDB 平台热度目录或日韩近一年目录。它只导入目录定义，不含 API Key、账号、个人 UUID、Trakt 授权或播放源地址，也不会替你连接 Trakt、配置 Torrentio、Comet 或 RD。Trakt 趋势及个人推荐需要在自己的 AIO 配置中另行开启。

导入预览的数量不代表所有平台当天一定有内容。导入还会保留已有的旧目录，记得关闭重复项、检查顺序，再保存自己的 AIO 配置。模板只供导入，本文不声称已经在另一份新账号配置中逐项安装验证；实际使用的目录和新增 Discover 筛选已在 Stremio Web 中检查。

### 为什么没有留下原站 Popular

我们也实测了 [Yastream](https://github.com/hoangtamthai/yastream) 和 [Yukistreams](https://github.com/kunolabs/yukistreams-addon) 的 Popular。两者选中的目录都来自 OneTouchTV，前几部高度重合，并不是两套独立的全网趋势数据。

AIO 虽然支持 **Import Custom Manifest**，但导入成功不等于作品资料一定能转换：这两排返回了原站私有编号。测试中，Yastream 经 AIO 展示目录后，详情转换返回空；Yuki 依靠已安装的 Yukistreams 可以显示详情和分集，但仍然主要是英文资料。

最后去掉了原站目录，改用平台地区热播榜，并保留华语自建栏目。**这只是这次版本、目录和配置下的兼容性结果，不代表这两个插件的所有目录永远无法使用。** 它们的片源能力与目录能力也要分别评价。

## 8. 首页顺序：先剧集，后电影，少一点重复

我主要看电视剧，因此最后按这个顺序组织：

1. Continue Watching，客户端自己的继续观看。
2. Trakt 趋势剧集、个性化剧集推荐。
3. Netflix 剧集 Top 10：台湾、美国、韩国、日本。
4. HBO Max、Prime Video、Apple TV+、Hulu 的美国剧集 Top 10，再放华语近30天在播热门。
5. Trakt 电影趋势与个性化推荐。
6. Netflix、HBO Max、Prime Video 的电影。

优先用 AIO 的 Catalogs 拖动排序、开关 Home。这里能控制的是 AIO 提供的栏目，不能一并控制 Continue Watching 或其他插件的栏目。

这次使用的 Stremio Web 没有满足上述需求的完整原生排序入口，我们还借助了社区的 [Stremio Addon Manager](https://stremio-addon-manager.pages.dev/)（[源码](https://github.com/the-nomadicat/stremio-addon-manager)）调整插件及缓存的目录清单：

1. 加载自己的插件，先保存备份。
2. 只隐藏不需要的 Cinemeta 首页目录，保留 Cinemeta 插件及资料能力；保留所需的 Discover 栏目。
3. 调整 AIO 和目录顺序，保留 Torrentio、Comet 与字幕插件。
4. Sync 到 Stremio，再刷新并实际检查。

它是网页管理工具，不是需要常驻、负责推荐的插件。调整结果会写回账号；以后重新安装或刷新插件 manifest，可能覆盖部分自定义名称和顺序，届时才需要再检查。

管理器能够读取、修改插件配置，配置中可能含 RD 凭据。登录凭据或 AuthKey 也应按敏感信息对待。不了解它时可以先停在 AIO 内排序，不必为了几排位置强行使用第三方管理器。**备份不要上传到公开仓库，“Enable saved logins”也只适合自己信任的个人浏览器。**

## 9. Discover 用来筛选 首页用来看热播

AIO 不只负责首页，它提供的目录也能出现在 Discover。一个插件可以提供多份目录，不用为每份片单再装一个插件；把目录设为仅在 Discover 显示，可以避免首页越来越长。

这次只新增两项：**TMDB · 高分剧集、TMDB · 高分电影**。在 AIO 的 Catalogs 找到对应的 TMDB Top Rated，启用目录、关闭首页显示，再保存并更新 Stremio。进入 Discover，先选 Series 或 Movie，再选高分目录，最后从类型下拉框选择悬疑、犯罪、喜剧等；`None` 表示不限类型。

![Discover 中的 TMDB 高分剧集与悬疑类型筛选](/images/stremio-chinese-home/discover-genre-filter.png)

*实际结果包含真人剧和动画。高分不等于只收真人剧，也不保证与个人口味一致。*

Top Rated 没有固定只收250部的限制，内容分页加载。这个 AIO 版本的实现按 TMDB 评分降序排列，并加了最低票数等条件，因此与 TMDB 网站默认榜单不一定完全相同。详情侧边看到的 IMDb 分数也不是这份目录的排序依据。

### 临时筛选和预设规则有区别

| 功能 | 在这套配置中怎么用 |
| --- | --- |
| 按类型 | 在高分目录里直接选，电影和剧集都可以 |
| 按年份 | AIO 另有 By Year 目录，每次选一年；这次试过后移除了 |
| 21世纪、近五年等范围 | 可以在 AIO 的 TMDB 自定义目录中预先设日期范围，再保留 Discover 的类型筛选 |
| 日期、语言、国家、评分、票数等多条件 | 可以在 AIO 配置页预设，但不会自动变成 Stremio Discover 里可自由组合的完整筛选面板 |

我没有把“2000年以来”应用到当前高分目录，也没有增加电影、剧集的年份目录。暂时只保留简单的类型筛选；需要精细组合条件时，可以先用 [TMDB 网站](https://www.themoviedb.org/tv/top-rated)找作品，再回 Stremio 搜索。

Trakt Trending、Trakt Popular、TMDB Top Rated 也不必全部重复添加。Trending 看近期观看活跃，Popular 综合评分和票数反映人气，Top Rated 偏评分；MDBList 既能承载现成片单，也能用规则生成目录。来源不同，不代表多加几排就能提高发现质量。纽约时报百佳等固定精选片单留待以后，本次没有接入。

## 10. 默认中文字幕

中文海报、中文简介和默认字幕是不同设置。在这次 Stremio Web 中，进入 **Settings → Player → Subtitles → Default Subtitles Language**，把默认语言从 English 改成 **中文 (Zhōngwén)**，即可设置中文优先，而不需要为此增加资料插件。

这里的语言项只写“中文”，不能据此承诺“有简体就必定优先简体，其次繁体”。自动选择还取决于字幕语言标签、资源内嵌字幕、播放器及字幕插件；遇到不合适的版本，仍需在播放时手动选择。使用外部播放器时，也要检查那个播放器自己的字幕偏好。

## 11. 几个实际踩过的坑

**装了 Comet，Torrentio 好像不见了。** 先看已安装插件，再对同一部作品检查资源，不要直接认定新插件“挤掉”旧插件。这次与 Cloudflare 相关的网络设置调整后，原来的 RD 结果恢复了，但单次现象不足以断定所有类似问题都是 Cloudflare。插件服务、DNS、代理、浏览器网络和缓存都值得分别核对。

**首页没有刚加的那一排。** 依次检查：配置是否启用、manifest 是否同步、目录接口是否有内容。我们遇到过 MDBList 显示 `0 shows · Waiting`、AIO 返回空列表，首页于是未显示这一排。那时改排序、反复重装都不能让上游立刻生成数据。

**MDBList 为什么不立即更新？** 它的动态列表在后台生成。测试时创建页提示首次填充一小时内，官方说明列出免费版约30分钟、之后24小时更新；具体以当时服务和账号界面为准。它很好用，但这套最终的地区目录不再依赖它，因此读者不必为了照抄本文额外注册。[MDBList 官方额度说明](https://docs.mdblist.com/docs/supporter)

**首页有中文，怎么还有英文海报？** 名称翻译、介绍翻译与海报图片是不同资料；某部作品没有中文图片、编号匹配不到、旧条目有缓存，都可能保留英文。中文化不是百分之百覆盖承诺。

**点进作品有名字，却没有可播放资源。** 目录有这部作品，不代表片源插件一定找到它。反过来，片源站的私有编号也不一定能被其他资源插件识别。测试时至少要看三层：目录有没有、详情对不对、资源能不能找到。本文对原站目录只验证到资料和分集，没有把打开详情说成完成了实际播放测试。

## 12. 如果重新配置一次，我会按这个顺序

先把一个片源配通，再加 Comet 做补充；接着只安装一套 AIO 中文资料和目录，连接 Trakt 的目录与官方观看同步；最后加少量平台地区 Top 10、华语在播目录，以及只在 Discover 显示的高分电影和剧集。每加一层，先验证，再继续。

不必照抄我的每一排，也不用相信存在一套社区公认、适合所有人的“毕业配置”。我最后最满意的变化，是首页从一堆插件各自推荐，变成了有明确用途的几组栏目：**全网趋势、自己的口味、平台地区热播、华语补充。** Discover 则留给临时按类型找片。

能解释清楚每排为什么在那里，遇到重复、空目录或资料错误时，才知道该改哪一层。

### 配置入口与参考

- [Stremio 官网](https://www.stremio.com/) / [Stremio Web](https://web.stremio.com/)
- [Torrentio 配置](https://torrentio.strem.fun/configure) / [Comet 项目](https://github.com/g0ldyy/comet) / [Real-Debrid](https://real-debrid.com/)
- [AIOMetadata 项目](https://github.com/cedya77/aiometadata) / [本次使用的公共实例](https://aiometadata.elfhosted.com/configure/)
- [Trakt](https://trakt.tv/) / [Stremio 官方 Trakt 同步说明](https://blog.stremio.com/stremio-tech-update-28-trakt-scrobbling-2-way-sync-more/)
- [TMDB Discover 剧集接口文档](https://developer.themoviedb.org/reference/discover-tv)
- [Streaming Catalogs 项目介绍](https://stremio-addons.net/addons/streaming-catalogs)：如果不追求统一中文首页，独立目录插件也是一种选择，不必和 AIO 重复开启相同栏目。

*本文只展示公开目录和不含凭据的界面，不提供个人安装链接、配置 UUID、RD Key 或第三方授权令牌。*
