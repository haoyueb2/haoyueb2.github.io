package p03_kyc;

import java.util.*;
import support.Check;
import static support.Check.*;
import p03_kyc.Solution.*;

public class TestMain {
    static final String H="col1,col2,col3,col4,col5,col6\n";
    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 header和空数据", () -> { eq(List.of(),s.verify("col1,col2,col3,col4,col5,col6\n",1)); });
        c.test("P1 正常行", () -> { eq(List.of(new Result("green",List.of())),s.verify(H+"a,green,c,green,green,f",1)); });
        c.test("P1 收集空列和长度", () -> { eq(List.of(new Result("west corp",List.of("EMPTY_col4","EMPTY_col6","COL5_LENGTH"))),s.verify(H+"a,west corp,c,,we,",1)); });
        c.test("P1 长度两端", () -> { eq(List.of(new Result("a",List.of()),new Result("b",List.of())),s.verify(H+"a,a,c,d,12345,f\na,b,c,d,"+"x".repeat(31)+",f",1)); });
        c.test("P2 原材料示例", () -> { eq(List.of(new Result("green valley llc",List.of()),new Result("north firm",List.of("BANNED_WORD")),new Result("alpha beta",List.of())),s.verify(H+"a,green valley llc,c,green valley park,green valley project,f\nx,north firm,y,north hub,north hub,z\nm,alpha beta,n,gamma,alpha site,p",2)); });
        c.test("P2 不把两列合并", () -> { eq(List.of(new Result("a b c d",List.of("INSUFFICIENT_OVERLAP"))),s.verify(H+"x,a b c d,y,a,b site,z",2)); });
        c.test("P2 停用词全空", () -> { eq(List.of(new Result("LLC Inc",List.of("NO_VALID_WORDS"))),s.verify(H+"a,LLC Inc,c,other,other,f",2)); });
        c.test("P2 CSV引号标点与大小写", () -> { eq(List.of(new Result("Blue, MOON LLC",List.of())),s.verify(H+"a,\"Blue, MOON LLC\",c,blue moon,moon site,f\r\n",2)); });
        c.test("P2 完整词禁词及重复词集合", () -> { eq(List.of(new Result("firmament firmament blue",List.of())),s.verify(H+"a,firmament firmament blue,c,blue,blue site,f",2)); });
        c.test("P2 超过长度与多失败", () -> { eq(List.of(new Result("north FIRM",List.of("EMPTY_col4","COL5_LENGTH","BANNED_WORD"))),s.verify(H+"a,north FIRM,c,,"+"north "+"x".repeat(27)+",f",2)); });
        c.finish();
    }
}
