# 11 Fraud Detection · 计数、比例与争议

来源：题库包整理稿；争议行为需澄清。材料定位：所给 Markdown 的 §2B.7。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目与分问

实现 `detect(fraudulentCodes, thresholds, merchantMcc, minTransactions, events, part)` 返回字典序、逗号连接的风险账户ID。保留事件 CSV 解析练习；其他章节因原稿未定义区块分隔符，直接提供类型化参数。

事件：`CHARGE,id,account,amount,code` 或 `DISPUTE,id`。

- P1 thresholds 为整数计数（通过 Double 传入），风险笔数≥门槛 且总笔数≥minTransactions。
- P2 thresholds 为[0,1]比例，风险笔数/总笔数≥门槛。
- P3 保留比例规则，DISPUTE 将指定 charge 变成非风险；可能撤销商户风险标记。

## 本地约定

争议不减少总笔数；重复争议幂等，只引用已有 charge；charge ID唯一。非 fraudulentCodes 的 code 均视为非风险。只评估至少有一笔交易的商户，minTransactions 是每个商户的总笔数。门槛齐全，事件合法，不按 Double 外观猜计数/比例，由 part 明确指定。输入不会溢出 int；金额不参与风险计算。返回最终状态，而不是曾经被标记的全部用户。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 11
python3 run.py 11 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../11-fraud.html)
