package p08_authorization;

import java.util.*;
import support.Check;
import static support.Check.*;
import p08_authorization.Solution.*;

public class TestMain {
    static final String Q="5,R1,5.60,111,bobs_burgers\n10,R2,500.00,222,a_corp";
    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 原例", () -> { eq(List.of("5 R1 5.60 APPROVE","10 R2 500.00 APPROVE"),s.report(Q,"")); });
        c.test("P1 排序并保留小数", () -> { eq(List.of("5 R1 5.60 APPROVE","10 R2 500.00 APPROVE"),s.report("10,R2,500.00,222,a_corp\r\n5,R1,5.60,111,bobs_burgers","")); });
        c.test("P1 空输入", () -> { eq(List.of(),s.report("","")); });
        c.test("P2 非追溯规则", () -> { eq(List.of("5 R1 5.60 REJECT","10 R2 500.00 APPROVE"),s.report(Q,"20,card_number,222\n1,merchant,bobs_burgers")); });
        c.test("P2 同时刻先规则", () -> { eq(List.of("5 R1 5.60 REJECT","10 R2 500.00 APPROVE"),s.report(Q,"5,merchant,bobs_burgers")); });
        c.test("P2 同时刻请求稳定", () -> { eq(List.of("5 B 1.0 APPROVE","5 A 2.00 REJECT"),s.report("5,B,1.0,1,x\n5,A,2.00,2,y","5,id,A")); });
        c.test("P2 多字段OR", () -> { eq(List.of("5 R1 5.60 REJECT","10 R2 500.00 REJECT"),s.report(Q,"1,amount,5.60\n1,card_number,222")); });
        c.test("P2 多次调用隔离", () -> { s.report(Q,"1,merchant,bobs_burgers"); eq(List.of("5 R1 5.60 APPROVE","10 R2 500.00 APPROVE"),s.report(Q,"")); });
        c.finish();
    }
}
