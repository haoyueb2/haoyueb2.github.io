# 08 Authorization · 动态风控报告

来源：题库包整理稿，只覆盖已知两问。材料定位：所给 Markdown 的 §2B.4。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目与分问

- P1 `report(requests, "")`：CSV 每行 `timestamp,id,amount,card_number,merchant`，全部 APPROVE，按 timestamp 升序输出 `timestamp id amount APPROVE`。
- P2 `report(requests, rules)`：规则 CSV 每行 `time,field,value`，从 time 起永久生效，匹配字段相等则 REJECT。

## 本地约定

请求与规则都可无序，时间相同规则先于请求生效，同时间请求保持输入顺序。支持字段 merchant、card_number、id、amount；比较原字符串，区分大小写，amount 输出保留原小数格式（5.60）。CSV 无 header、无引号、字段不含逗号，支持CRLF；输入合法。多个规则为 OR，空请求返回空列表；只报告最终每条请求结果，不回溯修改早于规则的请求。原稿未提供第三问，不推测。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 08
python3 run.py 08 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../08-authorization.html)
