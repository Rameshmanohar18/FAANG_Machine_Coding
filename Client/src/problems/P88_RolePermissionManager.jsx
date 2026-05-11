/**
 * PROBLEM 88 — Role & Permission Manager
 * Asked at: Google, ServiceNow, Okta
 */
import { useState, useMemo } from "react";

const PERMISSION_GROUPS = {
  "Users":    ["users:read","users:write","users:delete"],
  "Reports":  ["reports:read","reports:export","reports:create"],
  "Settings": ["settings:read","settings:write"],
  "Billing":  ["billing:read","billing:write","billing:admin"],
  "API":      ["api:read","api:write","api:admin"],
};

const ALL_PERMISSIONS = Object.values(PERMISSION_GROUPS).flat();

const INIT_ROLES = [
  { id:1, name:"Admin",    permissions:new Set(ALL_PERMISSIONS) },
  { id:2, name:"Manager",  permissions:new Set(["users:read","users:write","reports:read","reports:export","reports:create","settings:read","billing:read","api:read"]) },
  { id:3, name:"Analyst",  permissions:new Set(["reports:read","reports:export","api:read"]) },
  { id:4, name:"Viewer",   permissions:new Set(["users:read","reports:read","settings:read","api:read"]) },
];

const INIT_USERS = [
  { id:1, name:"Alice Chen",  roles:new Set([1]) },
  { id:2, name:"Bob Patel",   roles:new Set([2]) },
  { id:3, name:"Carol Davis", roles:new Set([3,4]) },
  { id:4, name:"Dave Kim",    roles:new Set([4]) },
];

export default function RolePermissionManager() {
  const [roles, setRoles]       = useState(INIT_ROLES);
  const [users, setUsers]       = useState(INIT_USERS);
  const [activeRole, setActiveRole] = useState(1);
  const [activeUser, setActiveUser] = useState(null);
  const [newRoleName, setNewRoleName] = useState("");
  const [userSearch, setUserSearch]   = useState("");
  const [tab, setTab]           = useState("roles"); // roles | users

  const role = roles.find(r=>r.id===activeRole);

  const togglePerm = (perm) => {
    setRoles(rs => rs.map(r => {
      if (r.id !== activeRole) return r;
      const p = new Set(r.permissions);
      p.has(perm) ? p.delete(perm) : p.add(perm);
      return { ...r, permissions:p };
    }));
  };

  const toggleUserRole = (userId, roleId) => {
    setUsers(us => us.map(u => {
      if (u.id !== userId) return u;
      const r = new Set(u.roles);
      r.has(roleId) ? r.delete(roleId) : r.add(roleId);
      return { ...u, roles:r };
    }));
  };

  const addRole = () => {
    if (!newRoleName.trim()) return;
    const id = Math.max(...roles.map(r=>r.id))+1;
    setRoles(rs=>[...rs,{ id, name:newRoleName.trim(), permissions:new Set() }]);
    setNewRoleName(""); setActiveRole(id);
  };

  const deleteRole = (id) => {
    setRoles(rs=>rs.filter(r=>r.id!==id));
    setUsers(us=>us.map(u=>({ ...u, roles:new Set([...u.roles].filter(r=>r!==id)) })));
    if (activeRole===id) setActiveRole(roles[0]?.id);
  };

  const effectivePerms = useMemo(() => {
    if (!activeUser) return new Set();
    const user = users.find(u=>u.id===activeUser);
    const perms = new Set();
    user?.roles.forEach(rid => {
      const r = roles.find(x=>x.id===rid);
      r?.permissions.forEach(p=>perms.add(p));
    });
    return perms;
  }, [activeUser, users, roles]);

  const filteredUsers = users.filter(u=>u.name.toLowerCase().includes(userSearch.toLowerCase()));

  return (
    <div className="card">
      <h2 className="card-title">🛡️ Role & Permission Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, ServiceNow, Okta.</strong> RBAC editor assigning permissions to roles and roles to users.
      </p>

      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)" }}>
        <button className={`btn btn-sm ${tab==="roles"?"btn-primary":"btn-ghost"}`} onClick={()=>setTab("roles")}>Roles & Permissions</button>
        <button className={`btn btn-sm ${tab==="users"?"btn-primary":"btn-ghost"}`} onClick={()=>setTab("users")}>Users & Roles</button>
      </div>

      {tab==="roles" && (
        <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
          {/* Role list */}
          <div style={{ flex:"0 0 180px", minWidth:160 }}>
            <div className="label" style={{ marginBottom:"var(--s3)" }}>Roles</div>
            {roles.map(r=>(
              <div key={r.id} style={{ display:"flex", alignItems:"center", gap:"var(--s2)", marginBottom:"var(--s2)" }}>
                <button onClick={()=>setActiveRole(r.id)}
                  style={{ flex:1, textAlign:"left", padding:"var(--s2) var(--s3)", borderRadius:"var(--r2)",
                    border:`1px solid ${activeRole===r.id?"var(--a)":"var(--gb)"}`,
                    background:activeRole===r.id?"var(--abg)":"transparent",
                    cursor:"pointer", fontFamily:"var(--font)", fontSize:"var(--sm)",
                    color:activeRole===r.id?"var(--a2)":"var(--t1)" }}>
                  {r.name}
                  <span style={{ marginLeft:"var(--s2)", fontSize:"var(--xs)", color:"var(--t3)" }}>
                    ({r.permissions.size})
                  </span>
                </button>
                {r.name!=="Admin" && (
                  <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)", padding:"2px 6px", fontSize:"var(--xs)" }}
                    onClick={()=>deleteRole(r.id)}>✕</button>
                )}
              </div>
            ))}
            <div style={{ display:"flex", gap:"var(--s2)", marginTop:"var(--s3)" }}>
              <input className="input" style={{ flex:1, fontSize:"var(--xs)", padding:"4px 8px" }}
                placeholder="New role..." value={newRoleName} onChange={e=>setNewRoleName(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&addRole()} />
              <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)" }} onClick={addRole}>+</button>
            </div>
          </div>

          {/* Permissions */}
          {role && (
            <div style={{ flex:1, minWidth:280 }}>
              <div className="label" style={{ marginBottom:"var(--s3)" }}>
                Permissions for <span style={{ color:"var(--a2)" }}>{role.name}</span>
              </div>
              {Object.entries(PERMISSION_GROUPS).map(([group, perms])=>(
                <div key={group} style={{ marginBottom:"var(--s4)" }}>
                  <div style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--t3)", textTransform:"uppercase",
                    letterSpacing:".08em", marginBottom:"var(--s2)" }}>{group}</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:"var(--s2)" }}>
                    {perms.map(perm=>{
                      const on = role.permissions.has(perm);
                      return (
                        <button key={perm} onClick={()=>togglePerm(perm)}
                          style={{ padding:"var(--s1) var(--s3)", borderRadius:"var(--pill)", cursor:"pointer",
                            border:`1px solid ${on?"var(--ok)":"var(--gb)"}`,
                            background:on?"rgba(34,197,94,.12)":"transparent",
                            color:on?"var(--ok)":"var(--t3)", fontSize:"var(--xs)", fontFamily:"var(--mono)",
                            fontWeight:on?700:400, transition:"all .2s" }}>
                          {on?"✓ ":""}{perm}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab==="users" && (
        <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
          {/* Users */}
          <div style={{ flex:1, minWidth:240 }}>
            <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)" }}>
              <input className="input" style={{ flex:1 }} placeholder="Search users..."
                value={userSearch} onChange={e=>setUserSearch(e.target.value)} />
            </div>
            {filteredUsers.map(u=>(
              <div key={u.id} onClick={()=>setActiveUser(activeUser===u.id?null:u.id)}
                style={{ background:"var(--glass2)", border:`1px solid ${activeUser===u.id?"var(--a)":"var(--gb)"}`,
                  borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s2)", cursor:"pointer" }}>
                <div style={{ fontWeight:600, color:"var(--t1)", marginBottom:"var(--s2)" }}>{u.name}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"var(--s2)" }}>
                  {roles.map(r=>(
                    <button key={r.id} onClick={e=>{e.stopPropagation();toggleUserRole(u.id,r.id);}}
                      style={{ padding:"2px 10px", borderRadius:"var(--pill)", cursor:"pointer",
                        border:`1px solid ${u.roles.has(r.id)?"var(--a)":"var(--gb)"}`,
                        background:u.roles.has(r.id)?"var(--abg)":"transparent",
                        color:u.roles.has(r.id)?"var(--a2)":"var(--t3)",
                        fontSize:"var(--xs)", fontFamily:"var(--font)" }}>
                      {u.roles.has(r.id)?"✓ ":""}{r.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Effective permissions */}
          {activeUser && (
            <div style={{ flex:1, minWidth:240 }}>
              <div className="label" style={{ marginBottom:"var(--s3)" }}>
                Effective Permissions — {users.find(u=>u.id===activeUser)?.name}
              </div>
              <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)", padding:"var(--s4)" }}>
                {Object.entries(PERMISSION_GROUPS).map(([group,perms])=>(
                  <div key={group} style={{ marginBottom:"var(--s3)" }}>
                    <div style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--t3)", marginBottom:"var(--s1)" }}>{group}</div>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:"var(--s1)" }}>
                      {perms.map(p=>(
                        <span key={p} style={{ fontSize:"var(--xs)", padding:"1px 8px", borderRadius:"var(--pill)",
                          background:effectivePerms.has(p)?"rgba(34,197,94,.12)":"transparent",
                          color:effectivePerms.has(p)?"var(--ok)":"var(--t3)",
                          border:`1px solid ${effectivePerms.has(p)?"var(--ok)":"var(--gb)"}`,
                          fontFamily:"var(--mono)" }}>
                          {effectivePerms.has(p)?"✓ ":""}{p}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
