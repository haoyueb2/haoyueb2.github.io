package support;
import java.util.*;

/** 轻量测试器：不依赖 JUnit，不需要 -ea；失败时仍继续跑其他用例。 */
public final class Check {
    private int passed, failed, skipped;
    public void test(String name, Runnable body) {
        String part = System.getProperty("practice.part", "all");
        if (!part.equals("all") && !name.startsWith("P" + part + " ")) { skipped++; return; }
        try { body.run(); passed++; System.out.println("  PASS " + name); }
        catch (Throwable e) {
            failed++;
            System.out.println("  FAIL " + name + " -> " + e);
        }
    }
    public static void eq(Object expected, Object actual) {
        if (!Objects.equals(expected, actual))
            throw new AssertionError("expected=" + expected + ", actual=" + actual);
    }
    public static void near(double expected, double actual) {
        if (!Double.isFinite(actual) || Math.abs(expected - actual) > 1e-9)
            throw new AssertionError("expected=" + expected + ", actual=" + actual);
    }
    public static void truth(boolean value, String message) {
        if (!value) throw new AssertionError(message);
    }
    public static void rejects(Runnable body) {
        try { body.run(); }
        catch (IllegalArgumentException e) { return; }
        throw new AssertionError("expected IllegalArgumentException");
    }
    public void finish() {
        System.out.println("Result: " + passed + " passed, " + failed + " failed");
        System.out.println("Skipped: " + skipped);
        if (passed + failed == 0) throw new AssertionError("没有匹配的测试分问");
        if (failed > 0) System.exit(1);
    }
}
