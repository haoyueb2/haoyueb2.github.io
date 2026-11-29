# 01 Task Tree · CSV 与层级打印

来源：论坛三篇面经；精确排版为本地约定。材料定位：所给 Markdown 的 §2.1。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目与分问

输入是无 header 的 CSV 字符串：

```text
01/01/2025,task,T1,cook dinner
01/01/2025,subtask,T1,T2,buy groceries
```

- P1 `render(csv, 1)`：只输出 task 行，每行 `id name`，忽略 subtask。
- P2 `render(csv, 2)`：支持一层 subtask，每个子节点前两个空格。
- P3 `render(csv, 3)`：一层子节点改为 `├─ ` / `└─ ` 前缀。
- P4 `render(csv, 4)`：支持任意深度。祖先还有后续兄弟时延续 `│  `，否则使用三个空格。根没有分支前缀。

## 本地约定

根顺序按 task 出现顺序，兄弟按各自 subtask 出现顺序，绝不按 timestamp 排序。父节点可以晚于孩子出现。ID 唯一，父存在，无环，P2/P3 输入最多一层。空输入返回空列表。每行 4 或 5 个字段；支持 CSV 引号、字段内逗号和 `""` 转义，不支持字段内换行；支持 CRLF。字段保留原样，不 trim。返回 List<String>，没有末尾换行。

例如 P4：

```text
T1 cook dinner
├─ T2 buy groceries
│  └─ T4 vegetables
└─ T3 set table
```

分问拆法是练习用，论坛没有一致的标准分问表。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 01
python3 run.py 01 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../01-task_tree.html)
