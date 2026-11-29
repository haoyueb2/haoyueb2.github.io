package p10_currency;

import java.util.*;
import support.Check;
import static support.Check.*;
import p10_currency.Solution.*;

public class TestMain {

    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 直连", () -> { near(7,s.convert("AUD:USD:0.7","AUD","USD",10,1).orElseThrow()); });
        c.test("P1 不补反向", () -> { eq(OptionalDouble.empty(),s.convert("AUD:USD:0.7","USD","AUD",10,1)); });
        c.test("P2 一个中间节点", () -> { near(8.4,s.convert("AUD:USD:0.7,USD:CAD:1.2","AUD","CAD",10,2).orElseThrow()); });
        c.test("P2 直连优先", () -> { near(5,s.convert("A:C:0.5,A:B:1,B:C:2","A","C",10,2).orElseThrow()); });
        c.test("P2 不允许三跳", () -> { eq(OptionalDouble.empty(),s.convert("A:B:1,B:C:1,C:D:1","A","D",10,2)); });
        c.test("P3 比较所有路径", () -> { near(11,s.convert("AUD:CAD:0.5,AUD:USD:0.7,AUD:JPY:100,USD:CAD:1.2,JPY:CAD:0.011","AUD","CAD",10,3).orElseThrow()); });
        c.test("P3 多跳", () -> { near(240,s.convert("A:B:2,B:C:3,C:D:4","A","D",10,3).orElseThrow()); });
        c.test("P4 独立请求同币与零金额", () -> { near(0,s.convert("A:B:2","A","B",0,4).orElseThrow()); near(8,s.convert("","X","X",8,4).orElseThrow()); eq(OptionalDouble.empty(),s.convert("A:B:2","A","X",1,4)); });
        c.finish();
    }
}
