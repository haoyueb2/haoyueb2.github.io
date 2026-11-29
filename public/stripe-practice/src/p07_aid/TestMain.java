package p07_aid;

import java.util.*;
import support.Check;
import static support.Check.*;
import p07_aid.Solution.*;

public class TestMain {

    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 多段与终止", () -> { eq(List.of("ABC","DE"),s.parse("03ABC02DE0")); });
        c.test("P1 空列表", () -> { eq(List.of(),s.parse("0")); });
        c.test("P1 原稿完整AID示例", () -> { eq(List.of("D27600002545500100","A000000003101001"),s.parse("18D2760000254550010016A0000000031010010")); });
        c.test("P1 非法编码", () -> { for(String x:List.of("","03AB0","00","03ABC","0extra","xxABC0")) rejects(()->s.parse(x)); });
        c.test("P2 保留卡片顺序去重", () -> { eq(List.of("B","A"),s.select("01B01A01B01C0",List.of("A","B"),false)); });
        c.test("P2 无交集", () -> { eq(List.of(),s.select("01A0",List.of("B"),false)); });
        c.test("P3 RID展开且去重", () -> { eq(List.of("A000000003101001","A000000003101002"),s.select("16A00000000310100110A0000000030",List.of("A000000003101001","A000000003101002"),true)); });
        c.test("P3 RID内按终端顺序", () -> { eq(List.of("A000000003B","A000000003A"),s.select("10A0000000030",List.of("A000000003B","A000000003A"),true)); });
        c.finish();
    }
}
