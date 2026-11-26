 "use client";
import { useMemo, useState } from "react";
import { Bot, ChevronDown, MessageSquare, Plus, Send, Sparkles, UserRound } from "lucide-react";
type Message = { role: "user" | "assistant"; text: string };
type Session = { id: number; title: string; messages: Message[] };
const agentOptions = ["Business Analyst", "Sales Insights", "Market Research"];
const seed: Session[] = [
 {id:1,title:"Q3 business performance",messages:[{role:"user",text:"Summarize Q3 business performance."},{role:"assistant",text:"I can help analyze business performance. Connect the backend and governed data sources to generate live insights."}]},
 {id:2,title:"Revenue trend analysis",messages:[{role:"user",text:"What changed in revenue this quarter?"},{role:"assistant",text:"I can compare revenue across periods once the analytics services are connected."}]}
];
export default function Home(){
 const [sessions,setSessions]=useState(seed),[activeId,setActiveId]=useState<number|null>(null),[agent,setAgent]=useState(agentOptions[0]),[agentOpen,setAgentOpen]=useState(false),[draft,setDraft]=useState("");
 const active=useMemo(()=>sessions.find(s=>s.id===activeId)??null,[sessions,activeId]);
 const welcome=!active||active.messages.length===0;
 function send(text=draft){
  const value=text.trim(); if(!value)return;
  const id=activeId??Date.now(), msg:Message={role:"user",text:value}, found=sessions.some(s=>s.id===id);
  setSessions(curr=>found?curr.map(s=>s.id===id?{...s,messages:[...s.messages,msg]}:s):[{id,title:value.length>34?value.slice(0,34)+"…":value,messages:[msg]},...curr]);
  setActiveId(id);setDraft("");
  window.setTimeout(()=>setSessions(curr=>curr.map(s=>s.id===id?{...s,messages:[...s.messages,{role:"assistant",text:"Prototype response: connect the ArthurAI API and selected agent to return live, permission-aware business insights."}]}:s)),350);
 }
 return <main className="shell">
  <aside className="sidebar"><div className="brand"><span className="brandIcon"><Sparkles size={18}/></span>ArthurAI</div>
   <button className="newChat" onClick={()=>{setActiveId(null);setDraft("");}}><Plus size={16}/>New chat</button>
   <div className="historyLabel">CHAT HISTORY</div><div className="historyList">{sessions.map(s=><button key={s.id} className={`historyItem ${activeId===s.id?"selected":""}`} onClick={()=>setActiveId(s.id)}><MessageSquare size={15}/><span>{s.title}</span></button>)}</div>
   <div className="user"><span className="avatar">AA</span><span><b>Workspace user</b><small>ArthurAI preview</small></span></div>
  </aside>
  <section className="main"><header className="topbar"><div>Workspace <span>/</span> Chat</div><div className="tag"><i/> Prototype</div></header>
   <div className="chatArea"><div className="heading"><div><div className="eyebrow">BUSINESS INTELLIGENCE ASSISTANT</div><h1>{welcome?"Good morning. What would you like to explore?":active?.title}</h1><p>{welcome?"Ask a question and explore business insights with ArthurAI.":"Continue your conversation with ArthurAI."}</p></div>
    <div className="agentWrap"><button className="agentSelect" onClick={()=>setAgentOpen(v=>!v)}><Bot size={17}/>{agent}<ChevronDown size={15}/></button>{agentOpen&&<div className="agentMenu">{agentOptions.map(a=><button key={a} onClick={()=>{setAgent(a);setAgentOpen(false);}}>{a}</button>)}</div>}</div>
   </div>
   {welcome?<div className="welcome"><div className="orb"><Sparkles size={27}/></div><h2>Your business, understood.</h2><p>Start a conversation by asking ArthurAI a question.</p></div>:<div className="messages">{active?.messages.map((m,i)=><div className={`message ${m.role}`} key={`${active.id}-${i}`}><span className="messageIcon">{m.role==="user"?<UserRound size={16}/>:<Sparkles size={16}/>}</span><div><b>{m.role==="user"?"You":"ArthurAI"}</b><p>{m.text}</p></div></div>)}</div>}
   <form className="composer" onSubmit={e=>{e.preventDefault();send();}}><textarea rows={1} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Message ArthurAI..." onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}}/><button disabled={!draft.trim()} aria-label="Send"><Send size={17}/></button></form><div className="note">ArthurAI can make mistakes. Verify important information.</div>
   </div>
  </section>
 </main>;
}
