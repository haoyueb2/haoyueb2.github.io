package p01_task_tree;

import java.util.*;
import support.Check;
import static support.Check.*;
import p01_task_tree.Solution.*;

public class TestMain {

    public static void main(String[] args) {
        Check c = new Check();
        Solution s = new Solution();
        c.test("P1 空输入", () -> { eq(List.of(), s.render("",1)); });
        c.test("P1 过滤子任务并保留根顺序", () -> { eq(List.of("B late", "A early"),s.render("9,task,B,late\n1,subtask,B,C,child\n1,task,A,early",1)); });
        c.test("P1 引号逗号与转义", () -> { eq(List.of("T Say \"hi\", Moon"),s.render("x,task,T,\"Say \"\"hi\"\", Moon\"",1)); });
        c.test("P2 子任务缩进", () -> { eq(List.of("T root","  A one","  B two"),s.render("x,task,T,root\nx,subtask,T,A,one\nx,subtask,T,B,two",2)); });
        c.test("P3 最后一项与多根", () -> { eq(List.of("T root","├─ A one","└─ B two","U solo"),s.render("x,task,T,root\nx,subtask,T,A,one\nx,subtask,T,B,two\nx,task,U,solo",3)); });
        c.test("P4 祖先竖线和末尾留白", () -> { eq(List.of("R root","├─ A alpha","│  └─ C child","└─ B beta","   └─ D deep"),s.render("x,task,R,root\nx,subtask,R,A,alpha\nx,subtask,R,B,beta\nx,subtask,A,C,child\nx,subtask,B,D,deep",4)); });
        c.test("P4 孩子先出现及CRLF", () -> { eq(List.of("R root","└─ C child"),s.render("9,subtask,R,C,child\r\n1,task,R,root\r\n",4)); });
        c.test("P4 重复调用无状态残留", () -> { s.render("x,task,A,a",4); eq(List.of("B b"),s.render("x,task,B,b",4)); });
        c.finish();
    }
}
