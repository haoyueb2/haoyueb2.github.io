package p04_portfolio;

import java.util.*;

/** 只在这里完成实现。测试采用的具体约定见同目录 README。 */
public class Solution {
    public record Trade(String symbol, String type, long price, long quantity, int day) {}
    public record Valuation(long cashBalance, Map<String,Long> holdings, long totalValue) {}
    public Valuation value(long initialBalance, List<Trade> transactions, Map<String,Long> currentPrices) { throw new UnsupportedOperationException("TODO"); }
}
