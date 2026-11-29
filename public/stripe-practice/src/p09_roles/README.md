# 09 Accounts / Users / Roles · 继承查询

来源：题库包整理稿；空filter示例与向下继承矛盾。材料定位：所给 Markdown 的 §2B.5。

这是可运行的本地练习规格；下述“本地约定”不代表现场原题。

## 题目与分问

`Account(id,parent)`，root 的 parent 为 null，结构无环，父存在；`Assignment(user,account,role)` 按分配出现顺序。

- P1 `getRoles(accounts, assignments, user, account, false)` 只返回直接角色。
- P2 最后一个参数为 true 时，同时继承祖先角色（不从孩子或兄弟继承）。
- P3 `getUsers(..., account, List.of())` 返回在该账户有任一有效角色的用户。
- P4 filter 非空时，返回拥有 filter 中**所有**角色的用户，可由直接与祖先角色组合满足。

## 本地约定

用户按 assignments 中首次出现的全局顺序输出；角色结果去重后按字典序。空 filter 仍仅限本账户有效用户，不等于所有已知用户：原稿把只在 proj_1 的 usr_3 也列在 wksp_1 空 filter 输出，与向下继承相矛盾，本地不采用该例。未知账户或用户返回空列表。只查询，不改变输入。

## 写代码与测试

在 `Solution.java` 实现接口；`TestMain.java` 提供可读测试，可自行补充。记录类型已给出，金额除特别注明外用 long，避免浮点金额误差。集合参数均不应被修改，返回集合可自由选择实现。没有要求最优复杂度的题，先保证工作正确。

```sh
python3 run.py 09
python3 run.py 09 --part 1
```

`--part` 只运行所选分问；完成后运行整题做回归。初始抛出 TODO 属于正常失败。

[题面、动画与完整参考实现](../../09-roles.html)
