# 06 Shipping Cost · 分段计价

来源：题库包整理稿。材料定位：所给 Markdown 的 §2B.1。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目与分问

实现 `calculate(order, rules, country)` 返回订单总运费。rules 类型为 country → product → List<Tier>。Tier(from,to,cost,fixed) 表示按**商品件数的序号区间**定价，闭区间，1起始；Long.MAX_VALUE 表示无上限。

- P1 单一按件费率；例 US mouse 550，laptop 1000，20与5件总16000。
- P2 分段按件费率；laptop 第1–2件1000，第3件起900，5件4700。
- P3 同时支持固定段费；前1–2件 fixed1000，只要该段有件数就收一次，第3件起每件900，5件3700。

## 本地约定

把原稿的 min=0 统一成1起始件号，避免零件也收费。零件数费用0；空订单0。数量非负、段有序连续且覆盖所有正件号；金额 long 安全范围。缺少国家或商品规则（包括该商品数量为0）抛 IllegalArgumentException。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 06
python3 run.py 06 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../06-shipping.html)
