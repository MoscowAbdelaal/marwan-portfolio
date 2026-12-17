"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUp, RotateCcw } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };
const starters = ["How did Marwan lead WAYORA?", "Explain APIs using a café", "Help me brainstorm an app", "نتكلم بالمصري؟"];

function renderReply(text: string) {
  return text.split(/(\*\*[^*\n]+\*\*|\x60[^\x60\n]+\x60)/g).map((part,i)=>{
    if (i % 2 === 0) return part;
    return part.startsWith("**") ? <strong key={i}>{part.slice(2,-2)}</strong>
      : <code key={i} className="bg-zinc-800 rounded px-1">{part.slice(1,-1)}</code>;
  });
}

export default function AgentChat() {
  const [messages,setMessages] = useState<Message[]>([]);
  const [input,setInput] = useState("");
  const [loading,setLoading] = useState(false);
  const [local,setLocal] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const box = log.current;
    if (!box) return;
    if (loading) box.scrollTop = box.scrollHeight;
    else if (messages.length) {
      const last = box.lastElementChild as HTMLElement;
      box.scrollTop = Math.min(box.scrollHeight, last.offsetTop - 16);
    }
  },[messages,loading]);

  async function send(text:string) {
    const message = text.trim();
    if (!message || loading) return;
    setInput("");
    setLoading(true);
    setMessages(prev=>[...prev,{role:"user",content:message}]);
    try {
      const res = await fetch("/api/chat",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({message,history:messages.slice(-12)}),
      });
      const data = await res.json();
      setLocal(data.mode === "local");
      setMessages(prev=>[...prev,{role:"assistant",content:data.reply}]);
    } catch {
      setInput(message);
      setMessages(messages);
      setLocal(true);
    } finally {
      setLoading(false);
    }
  }

  return <section id="agent" className="py-24 px-5">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-center mb-4">Moscow AI</h2>
      <p className="text-center mb-8">Ask about my work, talk through an idea, or just chat.</p>
      <div className="rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3">
          <span className="text-sm font-semibold">{local ? "Portfolio only · General chat unavailable" : "Moscow AI"}</span>
          <button className="flex gap-2 items-center text-sm disabled:opacity-50" disabled={loading || !messages.length}
            onClick={()=>{setMessages([]);setInput("");setLocal(false);editor.current?.focus()}}>
            <RotateCcw size={15}/> New chat
          </button>
        </div>
        <div ref={log} role="log" aria-label="Conversation" className="relative max-h-[430px] overflow-y-auto space-y-4 p-5">
          <p>Hey, I’m Moscow AI. What’s on your mind?</p>
          {!messages.length && <div className="flex gap-2 flex-wrap">
            {starters.map(s=><button key={s} dir="auto" className="rounded-full px-4 py-2 border border-zinc-700 hover:bg-zinc-800 text-sm" onClick={()=>send(s)}>{s}</button>)}
          </div>}
          {messages.map((m,i)=><div key={i} dir="auto" className={`w-fit max-w-[92%] whitespace-pre-wrap px-4 py-3 rounded-xl leading-relaxed ${m.role==="user"?"ml-auto bg-blue-600 text-white":"bg-zinc-950"}`}>{m.role === "assistant" ? renderReply(m.content) : m.content}</div>)}
          {loading && <p role="status" className="animate-pulse">Thinking…</p>}
        </div>
        <form onSubmit={e=>{e.preventDefault();send(input)}} className="flex items-end gap-3 p-4 border-t border-zinc-800">
          <textarea aria-label="Message Moscow AI" ref={editor} dir="auto" rows={2} maxLength={4000} placeholder="Ask anything…" value={input}
            onChange={e=>setInput(e.target.value)} disabled={loading}
            onKeyDown={e=>{if(e.key==="Enter" && !e.shiftKey && !e.nativeEvent.isComposing){e.preventDefault();send(input)}}}
            className="min-w-0 flex-1 p-3 border border-zinc-700 rounded-xl resize-y"/>
          <button type="submit" aria-label="Send" disabled={loading || !input.trim()} className="disabled:opacity-40"><ArrowUp size={20}/></button>
        </form>
      </div>
      <p className="text-center text-xs mt-5 text-zinc-500">Messages and recent replies are sent to Google Gemini. Avoid sharing sensitive information.</p>
    </div>
  </section>
}
