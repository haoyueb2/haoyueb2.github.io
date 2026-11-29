package p02_invoice;

import java.util.*;
import support.Check;
import static support.Check.*;
import p02_invoice.Solution.*;

public class TestMain {

    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 显式ID可金额不同", () -> { eq("p paid 300 amount for invoice a on date 2022-01-01",s.reconcile(List.of(new Invoice("a",100,"2022-01-01")),new Payment("p",300,"a"),0,1)); });
        c.test("P1 未知ID", () -> { eq("p has no matching invoice",s.reconcile(List.of(new Invoice("a",300,"2022-01-01")),new Payment("p",300,"missing"),0,1)); });
        c.test("P2 最早日期优先", () -> { eq("p paid 300 amount for invoice old on date 2022-01-01",s.reconcile(List.of(new Invoice("new",300,"2022-02-01"),new Invoice("old",300,"2022-01-01")),new Payment("p",300,null),0,2)); });
        c.test("P2 无匹配", () -> { eq("p has no matching invoice",s.reconcile(List.of(),new Payment("p",300,null),0,2)); });
        c.test("P2 保留显式ID", () -> { eq("p paid 10 amount for invoice a on date 2022-01-01",s.reconcile(List.of(new Invoice("a",20,"2022-01-01")),new Payment("p",10,"a"),0,2)); });
        c.test("P3 精确优先于更早的容差候选", () -> { eq("p paid 300 amount for invoice a on date 2022-01-03",s.reconcile(List.of(new Invoice("b",299,"2022-01-01"),new Invoice("a",300,"2022-01-03")),new Payment("p",300,null),2,3)); });
        c.test("P3 双向边界与日期而非差额", () -> { eq("p paid 300 amount for invoice old on date 2022-01-01 (forgiven 5)",s.reconcile(List.of(new Invoice("near",299,"2022-01-03"),new Invoice("old",305,"2022-01-01")),new Payment("p",300,null),5,3)); });
        c.test("P3 零容差和超界", () -> { eq("p has no matching invoice",s.reconcile(List.of(new Invoice("a",301,"2022-01-01")),new Payment("p",300,null),0,3)); });
        c.test("P3 同日稳定及long金额", () -> { eq("p paid 3000000000 amount for invoice z on date 2022-01-01",s.reconcile(List.of(new Invoice("z",3000000000L,"2022-01-01"),new Invoice("a",3000000000L,"2022-01-01")),new Payment("p",3000000000L,null),0,3)); });
        c.finish();
    }
}
