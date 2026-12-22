"use client";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
const starters=["Tell me about Abdul's projects","What is CDAO–2027?","What technologies does he use?"];
const welcome="Hi! I'm the portfolio assistant. Ask me about Abdul's projects, learning journey, capabilities or how to get in touch.";
export default function AWAssistant(){
 const pathname=usePathname()||"/";
 const [open,setOpen]=useState(false),[input,setInput]=useState(""),[busy,setBusy]=useState(false),[messages,setMessages]=useState([{role:"assistant",content:welcome}]);
 const listRef=useRef(null),inputRef=useRef(null);
 useEffect(()=>{if(open){const t=setTimeout(()=>inputRef.current?.focus(),120);return()=>clearTimeout(t);}},[open]);
 useEffect(()=>{if(listRef.current)listRef.current.scrollTop=listRef.current.scrollHeight;},[messages,busy]);
 async function send(value=input){
  const message=value.trim();if(!message||busy)return;
  setInput("");setMessages(m=>[...m,{role:"user",content:message}]);setBusy(true);
  try{
   const r=await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message,page:pathname,history:messages.slice(-8)})});
   const data=await r.json();if(!r.ok)throw new Error(data.error||"Unavailable");
   setMessages(m=>[...m,{role:"assistant",content:data.reply||"I don't have an answer for that yet. Please explore the project pages for more detail."}]);
  }catch{
   setMessages(m=>[...m,{role:"assistant",content:"I couldn't connect just now. You can still explore the About, Projects and Capabilities pages, or contact Abdul at abdulwahabbusiness211@gmail.com."}]);
  }finally{setBusy(false);}
 }
 return <div className="aw-chat-root">
  {open&&<section className="aw-chat-panel" aria-label="Portfolio assistant">
   <header className="aw-chat-header"><div className="aw-chat-avatar">AW</div><div><strong>Portfolio assistant</strong><span><i/>Here to help you explore</span></div><button type="button" className="aw-chat-close" onClick={()=>setOpen(false)} aria-label="Close assistant">×</button></header>
   <div className="aw-chat-messages" ref={listRef} aria-live="polite">{messages.map((m,i)=><div className={"aw-chat-message "+(m.role==="user"?"is-user":"is-assistant")} key={i}>{m.content}</div>)}{busy&&<div className="aw-chat-message is-assistant aw-chat-typing"><i/><i/><i/></div>}</div>
   {messages.length===1&&<div className="aw-chat-starters">{starters.map(s=><button key={s} type="button" onClick={()=>send(s)}>{s}<span>↗</span></button>)}</div>}
   <form className="aw-chat-form" onSubmit={e=>{e.preventDefault();send();}}><input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask about the portfolio…" maxLength={600} aria-label="Your question"/><button type="submit" disabled={!input.trim()||busy} aria-label="Send message">↗</button></form>
   <p className="aw-chat-note">Answers are based on the portfolio information.</p>
  </section>}
  <button type="button" className="aw-chat-launcher" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={open?"Close portfolio assistant":"Open portfolio assistant"}><span className="aw-chat-launcher-icon">{open?"×":"AW"}</span><span>{open?"Close":"Ask me"}</span>{!open&&<i/>}</button>
 </div>;
}
