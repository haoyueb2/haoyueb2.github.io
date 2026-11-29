package p09_roles;

import java.util.*;

/** 只在这里完成实现。测试采用的具体约定见同目录 README。 */
public class Solution {
    public record Account(String id, String parent) {}
    public record Assignment(String user, String account, String role) {}
    public List<String> getRoles(List<Account> accounts, List<Assignment> assignments, String user, String account, boolean inherited) { throw new UnsupportedOperationException("TODO"); }
    public List<String> getUsers(List<Account> accounts, List<Assignment> assignments, String account, List<String> filter) { throw new UnsupportedOperationException("TODO"); }
}
