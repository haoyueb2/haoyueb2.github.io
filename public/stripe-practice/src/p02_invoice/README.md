# 02 Payment & Invoice Reconciliation

来源：题库包整理稿；不是官方逐字题。材料定位：所给 Markdown 的 §2.2。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目与分问

`Invoice(id, amount, date)` 与 `Payment(id, amount, payingFor)`，date 为 ISO 日期字符串。调用 `reconcile(invoices, payment, forgiveness, part)` 返回句子：

```text
p paid 300 amount for invoice inv on date 2022-01-01
p has no matching invoice
```

- P1 按非 null 的 payingFor 指定 ID 找发票，不要求金额相等。
- P2 保留 P1；payingFor 为 null 时按金额精确匹配，多条取最早日期。
- P3 保留前两问；没有精确金额时允许绝对差 ≤ forgiveness，多候选仍取最早日期，追加 ` (forgiven 5)`。

## 本地约定

金额使用整数最小货币单位（输出也直接输出该整数）；f ≥ 0；发票 ID 唯一；同日期平局按输入顺序。未知显式 ID 返回 no matching，不回退到金额匹配（原材料未定义，练习补全）。精确匹配不追加 forgiven。输入不消耗发票，多次调用相互独立。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 02
python3 run.py 02 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../02-invoice.html)
