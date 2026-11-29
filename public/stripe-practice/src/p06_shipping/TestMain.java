package p06_shipping;

import java.util.*;
import support.Check;
import static support.Check.*;
import p06_shipping.Solution.*;

public class TestMain {
    static Map<String,Map<String,List<Tier>>> flat(){return Map.of("US",Map.of("mouse",List.of(new Tier(1,Long.MAX_VALUE,550,false)),"laptop",List.of(new Tier(1,Long.MAX_VALUE,1000,false))),"CA",Map.of("mouse",List.of(new Tier(1,Long.MAX_VALUE,750,false)),"laptop",List.of(new Tier(1,Long.MAX_VALUE,1100,false))));}
    static Map<String,Map<String,List<Tier>>> tiers(boolean fixed){return Map.of("US",Map.of("laptop",List.of(new Tier(1,2,1000,fixed),new Tier(3,Long.MAX_VALUE,900,false))));}
    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 平价订单", () -> { eq(16000L,s.calculate(Map.of("mouse",20L,"laptop",5L),flat(),"US")); });
        c.test("P1 加拿大", () -> { eq(20500L,s.calculate(Map.of("mouse",20L,"laptop",5L),flat(),"CA")); });
        c.test("P1 空订单", () -> { eq(0L,s.calculate(Map.of(),flat(),"US")); });
        c.test("P2 分段边界", () -> { eq(4700L,s.calculate(Map.of("laptop",5L),tiers(false),"US")); eq(2000L,s.calculate(Map.of("laptop",2L),tiers(false),"US")); });
        c.test("P3 固定费仅一次", () -> { eq(3700L,s.calculate(Map.of("laptop",5L),tiers(true),"US")); eq(1000L,s.calculate(Map.of("laptop",1L),tiers(true),"US")); });
        c.test("P3 零件不收固定费", () -> { eq(0L,s.calculate(Map.of("laptop",0L),tiers(true),"US")); });
        c.test("P3 缺失规则", () -> { rejects(()->s.calculate(Map.of("x",1L),flat(),"US")); rejects(()->s.calculate(Map.of(),flat(),"UK")); });
        c.test("P3 long订单", () -> { eq(3300000000000L,s.calculate(Map.of("laptop",3000000000L),flat(),"CA")); });
        c.finish();
    }
}
