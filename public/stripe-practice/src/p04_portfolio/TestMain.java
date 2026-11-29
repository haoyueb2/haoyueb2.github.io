package p04_portfolio;

import java.util.*;
import support.Check;
import static support.Check.*;
import p04_portfolio.Solution.*;

public class TestMain {

    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 无交易", () -> { eq(new Valuation(100,Map.of(),100),s.value(100,List.of(),Map.of())); });
        c.test("P1 两笔可见AAPL交易", () -> { eq(new Valuation(198900,Map.of("AAPL",2000L),200900),s.value(200000,List.of(new Trade("AAPL","buy",120,20,1),new Trade("AAPL","sell",130,10,2)),Map.of("AAPL",200L))); });
        c.test("P1 卖光省略", () -> { eq(new Valuation(110,Map.of(),110),s.value(100,List.of(new Trade("A","buy",10,2,1),new Trade("A","sell",15,2,2)),Map.of())); });
        c.test("P1 多股票当前价非成交价", () -> { eq(new Valuation(650,Map.of("A",400L,"B",300L),1350),s.value(1000,List.of(new Trade("A","buy",100,2,1),new Trade("B","buy",50,3,1)),Map.of("A",200L,"B",100L))); });
        c.test("P1 不按day排序", () -> { eq(new Valuation(110,Map.of(),110),s.value(100,List.of(new Trade("A","buy",10,1,9),new Trade("A","sell",20,1,1)),Map.of())); });
        c.test("P1 大金额乘法", () -> { eq(new Valuation(3000000000L,Map.of("A",6000000000L),9000000000L),s.value(9000000000L,List.of(new Trade("A","buy",3000000000L,2,1)),Map.of("A",3000000000L))); });
        c.finish();
    }
}
