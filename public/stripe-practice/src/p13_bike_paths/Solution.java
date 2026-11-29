package p13_bike_paths;

import java.util.*;

/** 只在这里完成实现。测试采用的具体约定见同目录 README。 */
public class Solution {
    public record Road(int u, int v, long distance, boolean bikeLane, long elevationGain, long trafficRisk) {}
    public record Pair(int u, int v) {}
    public record Route(long cost, List<Integer> path) {}
    public List<Route> routes(List<Road> roads, int start, int end, int k, boolean requireBikeLanes, Set<Pair> closedRoads) { throw new UnsupportedOperationException("TODO"); }
}
