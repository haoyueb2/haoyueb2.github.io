# 13 自行车 K 条简单路径 · 低优先级个例

来源：论坛电面个例，非主练。材料定位：所给 Markdown 的 §2.6。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目

无向图 `Road(u,v,distance,bikeLane,elevationGain,trafficRisk)`，成本 = distance+2×elevationGain+3×trafficRisk。实现 `routes(roads,start,end,k,requireBikeLanes,closedRoads)` 返回最多k条 `Route(cost,path)`。

先过滤无自行车道的边（开关开启时）及封闭的无向边，再返回不重复节点的简单路径。按成本升序，相同成本按节点整数序列字典序。不足k条全部返回，不可达返回空。

## 本地约定

P1 一次完整规格，不人为猜分问。节点为非负整数，无平行边或自环；边成本为非负long且路径和安全；正反方向使用同一成本（原评论问到但未获答，此处明确固定）。closedRoads 用 `Pair(u,v)`，方向不影响；k≥1。start=end 时直接 [(0,[start])]。论坛未提供完整示例边表，本地测试用独立小图。优先保证小图正确；原文n≤100,k≤10，枚举所有简单路径可能指数爆炸，测试通过不代表规模达标。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 13
python3 run.py 13 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../13-bike_paths.html)
