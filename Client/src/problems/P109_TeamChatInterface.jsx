/**
 * PROBLEM 109 — Team Chat Interface
 * Asked at: Google, Atlassian, Slack
 */
import { useState, useEffect, useRef } from "react";

const CHANNELS = [
  { id:"general",   name:"# general",   unread:0 },
  { id:"frontend",  name:"# frontend",  unread:3 },
  { id:"backend",   name:"# backend",   unread:1 },
  { id:"random",    name:"# random",    unread:0 },
  { id:"incidents", name:"🚨 incidents", unread:2 },
];

const USERS = {
  alice: { name:"Alice Chen",  avatar:"👩‍💻", color:"#6366f1" },
  bob:   { name:"Bob Patel",   avatar:"👨‍💼", color:"#22c55e" },
  carol: { name:"Carol Davis", avatar:"👩‍🎨", color:"#f59e0b" },
  bot:   { name:"Kiro Bot",    avatar:"🤖", color:"#06b6d4" },
};

const INIT_MESSAGES = {
  general: [
    { id:1, user:"alice", text:"Good morning team! 👋", ts:"09:00", reactions:{}, thread:[] },
    { id:2, user:"bob",   text:"Morning! Ready for the sprint review?", ts:"09:02", reactions:{"👍":["alice"]}, thread:[] },
    { id:3, user:"carol", text:"Yes! I'll share my screen at 10am", ts:"09:05", reactions:{"🎉":["alice","bob"]}, thread:[] },
  ],
  frontend: [
    { id:4, user:"alice", text:"PR #42 is ready for review", ts:"09:10", reactions:{}, thread:[
      { id:41, user:"bob", text:"On it! Looks good so far", ts:"09:12" },
    ]},
    { id:5, user:"carol", text:"I'll review after standup", ts:"09:15", reactions:{"👍":["alice"]}, thread:[] },
  ],
  backend:  [{ id:6, user:"bob", text:"API rate limiting is deployed to staging", ts:"09:20", reactions:{}, thread:[] }],
  random:   [{ id:7, user:"carol", text:"Anyone up for lunch? 🍕", ts:"12:00", reactions:{"🍕":["alice","bob"]}, thread:[] }],
  incidents:[{ id:8, user:"bot",   text:"🚨 Alert: CPU > 90% on prod-web-02", ts:"09:30", reactions:{}, thread:[] }],
};

const EMOJIS = ["👍","❤️","😂","🎉","🚀","👀"];

const BOT_REPLIES = [
  "Got it! I'll look into that.",
  "Thanks for the update! 🙌",
  "Interesting! Can you share more details?",
  "On it! Will update shortly.",
  "Great work! 🎉",
  "Noted. I'll follow up.",
];

let msgCounter = 100;

export default function TeamChatInterface() {
  const [channel, setChannel]   = useState("general");
  const [messages, setMessages] = useState(INIT_MESSAGES);
  const [input, setInput]       = useState("");
  const [thread, setThread]     = useState(null); // message id
  const [threadInput, setThreadInput] = useState("");
  const [reactionPicker, setReactionPicker] = useState(null);
  const [channels, setChannels] = useState(CHANNELS);
  const bottomRef               = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages, channel]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const msg = { id:msgCounter++, user:"alice", text:input, ts:new Date().toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"}), reactions:{}, thread:[] };
    setMessages(m=>({ ...m, [channel]:[...m[channel], msg] }));
    setChannels(cs=>cs.map(c=>c.id===channel?{...c,unread:0}:c));
    setInput("");
    // Bot reply after 2s
    setTimeout(()=>{
      const reply = { id:msgCounter++, user:"bot", text:BOT_REPLIES[Math.floor(Math.random()*BOT_REPLIES.length)],
        ts:new Date().toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"}), reactions:{}, thread:[] };
      setMessages(m=>({ ...m, [channel]:[...m[channel], reply] }));
    }, 2000);
  };

  const sendThreadReply = (msgId) => {
    if (!threadInput.trim()) return;
    const reply = { id:msgCounter++, user:"alice", text:threadInput,
      ts:new Date().toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"}) };
    setMessages(m=>({ ...m, [channel]:m[channel].map(msg=>
      msg.id===msgId ? { ...msg, thread:[...msg.thread, reply] } : msg
    )}));
    setThreadInput("");
  };

  const addReaction = (msgId, emoji) => {
    setMessages(m=>({ ...m, [channel]:m[channel].map(msg=>{
      if (msg.id!==msgId) return msg;
      const r = { ...msg.reactions };
      if (r[emoji]?.includes("alice")) r[emoji]=r[emoji].filter(u=>u!=="alice");
      else r[emoji]=[...(r[emoji]||[]),"alice"];
      if (r[emoji].length===0) delete r[emoji];
      return { ...msg, reactions:r };
    })}));
    setReactionPicker(null);
  };

  const switchChannel = (id) => {
    setChannel(id); setThread(null);
    setChannels(cs=>cs.map(c=>c.id===id?{...c,unread:0}:c));
  };

  const msgs = messages[channel] || [];
  const threadMsg = thread ? msgs.find(m=>m.id===thread) : null;

  return (
    <div className="card" style={{ padding:0, overflow:"hidden" }}>
      <div style={{ padding:"var(--s4) var(--s5)", borderBottom:"1px solid var(--gb)" }}>
        <h2 className="card-title" style={{ margin:0 }}>💬 Team Chat Interface</h2>
        <p style={{ margin:"var(--s1) 0 0", fontSize:"var(--xs)", color:"var(--t3)" }}>
          <strong>Asked at Google, Atlassian, Slack.</strong> Multi-channel chat with threading, reactions, and bot replies.
        </p>
      </div>

      <div style={{ display:"flex", height:520 }}>
        {/* Sidebar */}
        <div style={{ width:180, flexShrink:0, borderRight:"1px solid var(--gb)",
          padding:"var(--s3)", overflowY:"auto" }}>
          <div style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--t3)", textTransform:"uppercase",
            letterSpacing:".08em", marginBottom:"var(--s2)" }}>Channels</div>
          {channels.map(ch=>(
            <button key={ch.id} onClick={()=>switchChannel(ch.id)}
              style={{ width:"100%", textAlign:"left", padding:"var(--s2) var(--s3)", borderRadius:"var(--r1)",
                border:"none", background:channel===ch.id?"var(--abg)":"transparent",
                cursor:"pointer", fontFamily:"var(--font)", display:"flex",
                justifyContent:"space-between", alignItems:"center", marginBottom:2 }}>
              <span style={{ fontSize:"var(--xs)", color:channel===ch.id?"var(--a2)":"var(--t2)" }}>{ch.name}</span>
              {ch.unread>0 && (
                <span style={{ background:"var(--err)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:700, padding:"0 5px", minWidth:16, textAlign:"center" }}>
                  {ch.unread}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
          <div style={{ padding:"var(--s3) var(--s4)", borderBottom:"1px solid var(--gb)",
            fontWeight:700, color:"var(--t1)", fontSize:"var(--sm)" }}>
            {channels.find(c=>c.id===channel)?.name}
          </div>
          <div style={{ flex:1, overflowY:"auto", padding:"var(--s3) var(--s4)" }}>
            {msgs.map(msg=>{
              const user = USERS[msg.user];
              return (
                <div key={msg.id} style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)",
                  position:"relative" }}
                  onMouseEnter={e=>e.currentTarget.querySelector(".msg-actions")?.style&&(e.currentTarget.querySelector(".msg-actions").style.opacity="1")}
                  onMouseLeave={e=>e.currentTarget.querySelector(".msg-actions")?.style&&(e.currentTarget.querySelector(".msg-actions").style.opacity="0")}>
                  <div style={{ width:32, height:32, borderRadius:"50%", background:user?.color,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:16, flexShrink:0 }}>{user?.avatar}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", gap:"var(--s2)", alignItems:"baseline", marginBottom:"var(--s1)" }}>
                      <span style={{ fontWeight:700, fontSize:"var(--xs)", color:user?.color }}>{user?.name}</span>
                      <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{msg.ts}</span>
                    </div>
                    <div style={{ fontSize:"var(--sm)", color:"var(--t1)", lineHeight:1.5 }}>{msg.text}</div>
                    {/* Reactions */}
                    {Object.keys(msg.reactions).length > 0 && (
                      <div style={{ display:"flex", gap:"var(--s1)", marginTop:"var(--s2)", flexWrap:"wrap" }}>
                        {Object.entries(msg.reactions).map(([emoji,users])=>(
                          <button key={emoji} onClick={()=>addReaction(msg.id,emoji)}
                            style={{ display:"flex", alignItems:"center", gap:2, padding:"2px 8px",
                              borderRadius:"var(--pill)", border:`1px solid ${users.includes("alice")?"var(--a)":"var(--gb)"}`,
                              background:users.includes("alice")?"var(--abg)":"transparent",
                              cursor:"pointer", fontSize:"var(--xs)" }}>
                            {emoji} {users.length}
                          </button>
                        ))}
                      </div>
                    )}
                    {/* Thread count */}
                    {msg.thread.length > 0 && (
                      <button className="btn btn-ghost btn-sm" style={{ marginTop:"var(--s2)", fontSize:"var(--xs)", color:"var(--a2)" }}
                        onClick={()=>setThread(thread===msg.id?null:msg.id)}>
                        💬 {msg.thread.length} {msg.thread.length===1?"reply":"replies"}
                      </button>
                    )}
                  </div>
                  {/* Hover actions */}
                  <div className="msg-actions" style={{ position:"absolute", right:0, top:-4,
                    display:"flex", gap:"var(--s1)", opacity:0, transition:"opacity .15s",
                    background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r1)",
                    padding:"2px 4px" }}>
                    <button style={{ background:"none", border:"none", cursor:"pointer", fontSize:14 }}
                      onClick={()=>setReactionPicker(reactionPicker===msg.id?null:msg.id)}>😊</button>
                    <button style={{ background:"none", border:"none", cursor:"pointer", fontSize:12, color:"var(--t3)" }}
                      onClick={()=>setThread(thread===msg.id?null:msg.id)}>💬</button>
                  </div>
                  {/* Reaction picker */}
                  {reactionPicker===msg.id && (
                    <div style={{ position:"absolute", right:0, top:24, zIndex:10,
                      background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
                      padding:"var(--s2)", display:"flex", gap:"var(--s1)" }}>
                      {EMOJIS.map(e=>(
                        <button key={e} onClick={()=>addReaction(msg.id,e)}
                          style={{ background:"none", border:"none", cursor:"pointer", fontSize:18 }}>{e}</button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
          {/* Input */}
          <div style={{ padding:"var(--s3) var(--s4)", borderTop:"1px solid var(--gb)",
            display:"flex", gap:"var(--s2)" }}>
            <input className="input" style={{ flex:1 }}
              placeholder={`Message ${channels.find(c=>c.id===channel)?.name}`}
              value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&sendMessage()} />
            <button className="btn btn-primary btn-sm" onClick={sendMessage}>Send</button>
          </div>
        </div>

        {/* Thread panel */}
        {threadMsg && (
          <div style={{ width:280, flexShrink:0, borderLeft:"1px solid var(--gb)",
            display:"flex", flexDirection:"column" }}>
            <div style={{ padding:"var(--s3) var(--s4)", borderBottom:"1px solid var(--gb)",
              display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontWeight:700, fontSize:"var(--xs)", color:"var(--t1)" }}>Thread</span>
              <button className="btn btn-ghost btn-sm" onClick={()=>setThread(null)}>✕</button>
            </div>
            <div style={{ flex:1, overflowY:"auto", padding:"var(--s3)" }}>
              {/* Original */}
              <div style={{ background:"var(--glass2)", borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s3)" }}>
                <div style={{ fontSize:"var(--xs)", color:USERS[threadMsg.user]?.color, fontWeight:700, marginBottom:"var(--s1)" }}>
                  {USERS[threadMsg.user]?.name}
                </div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t1)" }}>{threadMsg.text}</div>
              </div>
              {/* Replies */}
              {threadMsg.thread.map(r=>(
                <div key={r.id} style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s3)" }}>
                  <div style={{ width:24, height:24, borderRadius:"50%", background:USERS[r.user]?.color,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, flexShrink:0 }}>
                    {USERS[r.user]?.avatar}
                  </div>
                  <div>
                    <div style={{ fontSize:"var(--xs)", color:USERS[r.user]?.color, fontWeight:700 }}>{USERS[r.user]?.name}</div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t1)" }}>{r.text}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding:"var(--s3)", borderTop:"1px solid var(--gb)", display:"flex", gap:"var(--s2)" }}>
              <input className="input" style={{ flex:1, fontSize:"var(--xs)" }} placeholder="Reply..."
                value={threadInput} onChange={e=>setThreadInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&sendThreadReply(threadMsg.id)} />
              <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)" }}
                onClick={()=>sendThreadReply(threadMsg.id)}>↩</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
