package p09_roles;

import java.util.*;
import support.Check;
import static support.Check.*;
import p09_roles.Solution.*;

public class TestMain {
    static final List<Account> A=List.of(new Account("r",null),new Account("w","r"),new Account("s","r"),new Account("p","w"));
    static final List<Assignment> X=List.of(new Assignment("u1","r","admin"),new Assignment("u2","w","viewer"),new Assignment("u3","p","editor"));
    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 只直接角色", () -> { eq(List.of(),s.getRoles(A,X,"u1","w",false)); eq(List.of("viewer"),s.getRoles(A,X,"u2","w",false)); });
        c.test("P2 向下继承", () -> { eq(List.of("admin"),s.getRoles(A,X,"u1","p",true)); });
        c.test("P2 不向上或横向", () -> { eq(List.of(),s.getRoles(A,X,"u3","w",true)); eq(List.of(),s.getRoles(A,X,"u2","s",true)); });
        c.test("P2 重复角色去重排序", () -> { eq(List.of("admin","viewer"),s.getRoles(A,List.of(new Assignment("u","r","viewer"),new Assignment("u","w","admin"),new Assignment("u","p","viewer")),"u","p",true)); });
        c.test("P3 空filter的本地语义", () -> { eq(List.of("u1","u2"),s.getUsers(A,X,"w",List.of())); });
        c.test("P3 全局用户顺序", () -> { eq(List.of("u3","u1"),s.getUsers(A,List.of(new Assignment("u3","p","e"),new Assignment("u1","r","a")),"p",List.of())); });
        c.test("P4 所有角色可跨祖先组合", () -> { eq(List.of("u"),s.getUsers(A,List.of(new Assignment("u","r","admin"),new Assignment("u","w","editor"),new Assignment("v","w","admin")),"p",List.of("admin","editor"))); });
        c.test("P4 未知账户", () -> { eq(List.of(),s.getUsers(A,X,"missing",List.of())); });
        c.finish();
    }
}
