package p13_bike_paths;

import java.util.*;
import support.Check;
import static support.Check.*;
import p13_bike_paths.Solution.*;

public class TestMain {
    static final List<Road> G=List.of(new Road(0,1,1,false,0,0),new Road(1,3,1,true,0,0),new Road(0,2,1,true,0,0),new Road(2,3,1,true,0,0),new Road(0,3,5,true,0,0));
    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 成本与字典序", () -> { eq(List.of(new Route(2,List.of(0,1,3)),new Route(2,List.of(0,2,3)),new Route(5,List.of(0,3))),s.routes(G,0,3,3,false,Set.of())); });
        c.test("P1 反向封路", () -> { eq(List.of(new Route(2,List.of(0,2,3)),new Route(5,List.of(0,3))),s.routes(G,0,3,5,false,Set.of(new Pair(1,0)))); });
        c.test("P1 自行车道开关", () -> { eq(List.of(new Route(2,List.of(0,2,3)),new Route(5,List.of(0,3))),s.routes(G,0,3,5,true,Set.of())); });
        c.test("P1 原地", () -> { eq(List.of(new Route(0,List.of(7))),s.routes(List.of(),7,7,3,true,Set.of())); });
        c.test("P1 不可达", () -> { eq(List.of(),s.routes(G,0,9,3,false,Set.of())); });
        c.test("P1 复合成本", () -> { eq(List.of(new Route(12,List.of(0,1))),s.routes(List.of(new Road(0,1,2,true,2,2)),0,1,1,false,Set.of())); });
        c.test("P1 带环时不能重复节点", () -> { eq(List.of(new Route(2,List.of(0,2)),new Route(3,List.of(0,1,2))),s.routes(List.of(new Road(0,1,1,true,0,0),new Road(1,2,2,true,0,0),new Road(0,2,2,true,0,0)),0,2,5,false,Set.of())); });
        c.finish();
    }
}
