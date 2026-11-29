package p02_invoice;

import java.util.*;

/** 只在这里完成实现。测试采用的具体约定见同目录 README。 */
public class Solution {
    public record Invoice(String id, long amount, String date) {}
    public record Payment(String id, long amount, String payingFor) {}
    public String reconcile(List<Invoice> invoices, Payment payment, long forgiveness, int part) { throw new UnsupportedOperationException("TODO"); }
}
