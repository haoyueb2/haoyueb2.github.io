package p05_rebalance;

import java.util.*;
import support.Check;
import static support.Check.*;
import p05_rebalance.Solution.*;

public class TestMain {
    static void valid(Solution s, Map<String,Long> input) {
        Map<String,Long> snapshot=new HashMap<>(input), now=new HashMap<>(input);
        List<Transfer> moves=s.rebalance(input);
        eq(snapshot,input);
        for(Transfer t:moves) {
            truth(now.containsKey(t.from())&&now.containsKey(t.to()),"未知账户");
            truth(!t.from().equals(t.to())&&t.amount()>0,"无效转账");
            truth(now.get(t.from())>=t.amount(),"透支");
            now.put(t.from(),now.get(t.from())-t.amount());
            now.put(t.to(),now.get(t.to())+t.amount());
        }
        for(long v:now.values()) truth(v>=100,"最终余额不足100: "+now);
        eq(snapshot.values().stream().mapToLong(Long::longValue).sum(),now.values().stream().mapToLong(Long::longValue).sum());
    }
    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 官方五账户验证不变量", () -> { valid(s,new LinkedHashMap<>(Map.of("AU",80L,"US",140L,"MX",110L,"SG",120L,"FR",70L))); });
        c.test("P1 已满足", () -> { valid(s,Map.of("a",100L,"b",200L)); });
        c.test("P1 恰好总额足够", () -> { valid(s,Map.of("a",0L,"b",0L,"c",300L)); });
        c.test("P1 多个供给方", () -> { valid(s,Map.of("a",20L,"b",120L,"c",130L,"d",130L)); });
        c.test("P1 空账户", () -> { eq(List.of(),s.rebalance(Map.of())); });
        c.test("P1 总资金不足", () -> { rejects(()->s.rebalance(Map.of("a",99L,"b",100L))); });
        c.test("P1 long金额", () -> { valid(s,Map.of("a",0L,"b",5000000000L)); });
        c.finish();
    }
}
