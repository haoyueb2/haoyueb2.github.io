# 04 Portfolio · 账户估值

来源：论坛只提供第一问；输入交易原例截断。材料定位：所给 Markdown 的 §2.5。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目

实现 `value(initialBalance, transactions, currentPrices)`。交易记录 `Trade(symbol, type, price, quantity, day)` 按列表顺序执行，type 为 buy/sell。返回 `Valuation(cashBalance, holdings, totalValue)`，holdings 是 **symbol → 当前市值**，不是股数。

## 本地约定

只有 P1，不猜后续题。全部金额与数量为非负整数；交易合法，卖出不超持仓、买入资金充足，剩余持仓均有当前价。day 不控制排序，不额外收费用；零持股从结果中省略。输入与输出全部计算在 long 安全范围内，注意中间乘法使用 long。Map 不比较迭代顺序。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 04
python3 run.py 04 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../04-portfolio.html)
