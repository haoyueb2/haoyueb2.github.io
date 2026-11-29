package p11_fraud;

import java.util.*;
import support.Check;
import static support.Check.*;
import p11_fraud.Solution.*;

public class TestMain {
    static final Set<String> F=Set.of("bad");
    static final Map<String,String> M=Map.of("a","m","b","m");

    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 门槛等号和排序", () -> { eq("a,b",s.detect(F,Map.of("m",2.0),M,0,List.of("CHARGE,1,b,10,bad","CHARGE,2,a,10,bad","CHARGE,3,b,10,bad","CHARGE,4,a,10,bad"),1)); });
        c.test("P1 最小笔数未到", () -> { eq("",s.detect(F,Map.of("m",1.0),M,3,List.of("CHARGE,1,a,10,bad"),1)); });
        c.test("P2 比例等号", () -> { eq("a",s.detect(F,Map.of("m",0.5),M,2,List.of("CHARGE,1,a,10,bad","CHARGE,2,a,10,ok"),2)); });
        c.test("P2 非风险也进分母", () -> { eq("",s.detect(F,Map.of("m",0.75),M,0,List.of("CHARGE,1,a,10,bad","CHARGE,2,a,10,unknown"),2)); });
        c.test("P3 争议撤销且保留分母", () -> { eq("",s.detect(F,Map.of("m",0.8),M,2,List.of("CHARGE,1,a,10,bad","CHARGE,2,a,10,bad","CHARGE,3,a,10,bad","DISPUTE,2"),3)); });
        c.test("P3 重复争议幂等", () -> { eq("a",s.detect(F,Map.of("m",0.5),M,0,List.of("CHARGE,1,a,10,bad","CHARGE,2,a,10,bad","DISPUTE,1","DISPUTE,1"),3)); });
        c.test("P3 争议正常交易无变化", () -> { eq("a",s.detect(F,Map.of("m",0.5),M,0,List.of("CHARGE,1,a,10,bad","CHARGE,2,a,10,ok","DISPUTE,2"),3)); });
        c.test("P3 无交易不评估零门槛", () -> { eq("",s.detect(F,Map.of("m",0.0),M,0,List.of(),3)); });
        c.finish();
    }
}
