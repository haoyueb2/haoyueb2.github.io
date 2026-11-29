package p06_shipping;

import java.util.*;

/** 只在这里完成实现。测试采用的具体约定见同目录 README。 */
public class Solution {
    public record Tier(long from, long to, long cost, boolean fixed) {}
    public long calculate(Map<String,Long> order, Map<String,Map<String,List<Tier>>> rules, String country) { throw new UnsupportedOperationException("TODO"); }
}
