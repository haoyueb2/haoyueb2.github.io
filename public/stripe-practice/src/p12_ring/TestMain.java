package p12_ring;

import java.util.*;
import support.Check;
import static support.Check.*;
import p12_ring.Solution.*;

public class TestMain {

    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 原稿首例", () -> { eq("[2, 2, 1, 1, 1]",Arrays.toString(s.visits(5,7,1))); });
        c.test("P1 零次观察", () -> { eq("[0, 0, 0]",Arrays.toString(s.visits(3,0,1))); });
        c.test("P1 单节点大步数", () -> { eq("[1000000000000]",Arrays.toString(s.visits(1,1000000000000L,1))); });
        c.test("P2 纠正原稿第二例", () -> { eq("[2, 1, 1, 1, 1]",Arrays.toString(s.visits(5,6,2))); });
        c.test("P2 不互质仅访问子环", () -> { eq("[3, 0, 3, 0, 2, 0]",Arrays.toString(s.visits(6,8,2))); });
        c.test("P2 k等于n", () -> { eq("[7, 0, 0, 0]",Arrays.toString(s.visits(4,7,4))); });
        c.test("P2 大m周期分配", () -> { eq("[333333333334, 0, 333333333333, 0, 333333333333, 0]",Arrays.toString(s.visits(6,1000000000000L,2))); });
        c.finish();
    }
}
