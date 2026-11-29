# 03 KYC · CSV verification

来源：题库包整理稿，论坛只确认 CSV 输入。材料定位：所给 Markdown 的 §2.3。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目与分问

输入带 header 的六列 CSV：`col1,col2,col3,col4,col5,col6`。按输入顺序返回 `Result(name, reasons)`；name 是 col2，reasons 为空表示 VERIFIED。

- P1 检查每列非空、col5 长度在 [5,31]。
- P2 保留 P1，加入 col2 禁词与词集合重叠规则。

禁词：COMPANY、FIRM、CORPORATION、LIMITED、LTD，不区分大小写。col2、col4、col5 去标点、忽略大小写、删除 LLC/INC、去重后形成词集合；col2 非空，且与 col4 **或** col5 任一个集合的重叠比例至少 50%。

## 本地约定

分问拆分为练习自定。CSV 支持双引号、逗号、`""`、CRLF、末尾空列，不支持引号内换行。解析后 trim，空白算空；col5 长度用 trim 后 Java String.length()。禁词采用完整词匹配（不是子串），单词为 `[a-z0-9]+`，标点作为分隔；不合并 col4/col5。

失败 reasons 按顺序收集：`EMPTY_col1` … `EMPTY_col6`、`COL5_LENGTH`、`BANNED_WORD`、`NO_VALID_WORDS` 或 `INSUFFICIENT_OVERLAP`；col2 词集合为空时只报 NO_VALID_WORDS，不再报重叠不足。可同时有多项失败。空数据或仅 header 返回空列表。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 03
python3 run.py 03 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../03-kyc.html)
