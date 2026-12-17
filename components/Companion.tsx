"use client";

import { useEffect,useRef,useState } from "react";
import { MoscowRunner } from "./Loading";

export default function Companion(){
  const button=useRef<HTMLButtonElement>(null);
  const start=useRef({x:0,y:0});
  const dragged=useRef(false);
  const [hidden,setHidden]=useState(false);
  useEffect(()=>{
    const agent=document.getElementById("agent");
    if(!agent)return;
    const observer=new IntersectionObserver(([entry])=>setHidden(entry.isIntersecting),{threshold:.12});
    observer.observe(agent);
    const reset=()=>button.current?.removeAttribute("style");
    window.addEventListener("resize",reset);
    return ()=>{observer.disconnect();window.removeEventListener("resize",reset)};
  },[]);
  return <button className="companion" ref={button} hidden={hidden} title="Ask Moscow AI · Drag to move" aria-label="Open Moscow AI"
    onPointerDown={e=>{start.current={x:e.clientX,y:e.clientY};dragged.current=false;e.currentTarget.setPointerCapture(e.pointerId)}}
    onPointerMove={e=>{
      const el=e.currentTarget;
      if(!el.hasPointerCapture(e.pointerId))return;
      const r=el.getBoundingClientRect();
      if(!dragged.current && Math.hypot(e.clientX-start.current.x,e.clientY-start.current.y)<6)return;
      dragged.current=true;
      el.style.left=Math.max(8,Math.min(innerWidth-r.width-8,e.clientX-r.width/2))+"px";
      el.style.top=Math.max(90,Math.min(innerHeight-r.height-8,e.clientY-r.height/2))+"px";
    }}
    onClick={e=>{
      if(e.detail && dragged.current)return;
      document.getElementById("agent")?.scrollIntoView();
      document.querySelector<HTMLTextAreaElement>("#agent textarea")?.focus({preventScroll:true});
    }}><MoscowRunner/><b>AI</b></button>
}
