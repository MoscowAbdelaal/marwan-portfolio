"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BadgeCheck, BriefcaseBusiness, ChevronDown, Compass, Download, FlaskConical, GitBranch, Layers3, Mail, Map, Moon, Plane, Sparkles, SquareTerminal, Sun, Ticket, UserRound, X } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { profile } from "@/lib/data/profile";
import { useTheme } from "./Theme";

const links = [
  ["projects","Work"],["about","About"],["experience","Experience"],["contact","Contact"],
  ["skills","Skills"],["journey","Journey"],["github","GitHub activity"],["certifications","Certifications"],
  ["agent","Moscow AI"],["future","Playground"],["after-hours","After hours"],
];
const destinationIcons = [Plane, UserRound, BriefcaseBusiness, Mail, Layers3, Map, GitBranch, BadgeCheck, Sparkles, FlaskConical, Ticket];
const cv="/cv/Marwan_Abdelaal_CV.pdf";
type Panel = "terminal"|"recruiter";
const commands:Record<string,string> = {
  help:"whoami · projects · skills · experience · contact · github · clear · sudo hire-moscow",
  whoami:"Marwan Abdelaal, aka Moscow. Software engineer in Cairo, GIU student and part-time teaching assistant.",
  projects:projects.map(p=>p.title).join("\n"),
  skills:"TypeScript · NestJS · React · Python · MongoDB · PostgreSQL · Redis · Docker · Gemini",
  experience:"FlyRank AI — Backend AI Engineering Intern, Jul–Sep 2026. ICTeam El Komy — Teaching Assistant since June 2024.",
  contact:profile.email,github:profile.github,
  "sudo hire-moscow":"Permission granted. The next step is yours → "+profile.email,
};
function ConsolePanel(){
  const [lines,setLines]=useState([commands.help]);
  const [input,setInput]=useState("");
  const log=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[lines]);
  return <div className="console">
    <div role="log" ref={log}>{lines.map((line,i)=><p key={i}>{line}</p>)}</div>
    <form onSubmit={e=>{
      e.preventDefault();
      const cmd=input.trim().toLowerCase();
      if(!cmd)return;
      const known=Object.hasOwn(commands,cmd);
      if(cmd==="sudo hire-moscow")window.dispatchEvent(new Event("moscow:hire"));
      setLines(cmd==="clear"?[]:[...lines.slice(-24),"$ "+cmd,known?commands[cmd]:"Unknown command. Type help."]);
      setInput("");
    }}><span>$</span><input autoFocus aria-label="Terminal command" autoComplete="off" maxLength={80} value={input} onChange={e=>setInput(e.target.value)} placeholder="Try whoami"/><button>Run ↵</button></form>
  </div>;
}
export default function Navbar(){
  const path=usePathname();
  const {night,time,choose}=useTheme();
  const [expanded,setExpanded]=useState(false);
  const dock=useRef<HTMLElement>(null);
  const toggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!expanded)return;
    const outside=(event:PointerEvent)=>{
      if(event.target instanceof Node && !dock.current?.contains(event.target))setExpanded(false);
    };
    const escape=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){setExpanded(false);toggle.current?.focus()}
    };
    document.addEventListener("pointerdown",outside);
    document.addEventListener("keydown",escape);
    return ()=>{
      document.removeEventListener("pointerdown",outside);
      document.removeEventListener("keydown",escape);
    };
  },[expanded]);
  const dialog=useRef<HTMLDialogElement>(null);
  const [panel,setPanel]=useState<Panel>("terminal");
  const [active,setActive]=useState("");
  const [dev,setDev]=useState(false);
  const [notice,setNotice]=useState("");
  const [badges,setBadges]=useState<string[]>([]);
  function open(which:Panel){
    setExpanded(false);
    setPanel(which);
    if(!dialog.current?.open)dialog.current?.showModal();
    requestAnimationFrame(()=>dialog.current?.querySelector("input")?.focus());
  }
  useEffect(()=>{
    let typed="";
    function badge(label:string){setBadges(prev=>prev.includes(label)?prev:[...prev,label])}
    function onKey(e:KeyboardEvent){
      if(e.metaKey||e.altKey||e.ctrlKey||e.key.length!==1||dialog.current?.open||
        (e.target instanceof HTMLElement && (e.target.isContentEditable||e.target.closest("input,textarea,select"))))return;
      typed=(typed+e.key.toLowerCase()).slice(-6);
      if(typed==="moscow"){setDev(v=>!v);badge("Secret mode")}
    }
    function hire(){badge("Hiring manager")}
    function explore(){badge("System explorer")}
    window.addEventListener("keydown",onKey);
    window.addEventListener("moscow:hire",hire);
    window.addEventListener("moscow:explore",explore);
    return ()=>{
      window.removeEventListener("keydown",onKey);
      window.removeEventListener("moscow:hire",hire);
      window.removeEventListener("moscow:explore",explore);
    };
  },[]);
  useEffect(()=>{
    if(!badges.length)return;
    const frame=requestAnimationFrame(()=>setNotice(badges.at(-1)??""));
    const id=setTimeout(()=>setNotice(""),2800);
    return ()=>{cancelAnimationFrame(frame);clearTimeout(id)};
  },[badges]);
  useEffect(()=>{document.documentElement.classList.toggle("dev-view",dev)},[dev]);
  useEffect(()=>{
    const sections=Array.from(document.querySelectorAll("main section[id]"));
    const sync=()=>setActive(sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.38).at(-1)?.id||"");
    sync(); window.addEventListener("scroll",sync,{passive:true});
    return ()=>window.removeEventListener("scroll",sync);
  },[path]);
  function close(){dialog.current?.close()}
  return <>
    <nav ref={dock} className="dock" data-expanded={expanded} aria-label="Main">
      <div className="dock-main">
      <Link className="brand" href="/#top" aria-label="Moscow home" onClick={()=>setExpanded(false)}><span className="monogram">M</span><strong>Moscow</strong></Link>
      <div className="dock-links">{links.slice(0,4).map(([id,label])=><a key={id} aria-current={active===id?"location":undefined} href={"/#"+id} onClick={()=>setExpanded(false)}>{label}</a>)}</div>
      <button ref={toggle} type="button" className="dock-explore" aria-expanded={expanded} aria-controls="dock-destinations" onClick={()=>setExpanded(value=>!value)}>
        <Compass aria-hidden="true"/> Explore <ChevronDown aria-hidden="true"/>
      </button>
      <button className="dock-terminal" aria-label="Terminal" onClick={()=>open("terminal")}><SquareTerminal/></button>
      <button aria-label={night?"Day mode":"Night mode"} onClick={()=>choose(night?"day":"night")}>{night?<Sun/>:<Moon/>}</button>
      <a className="dock-cv" href={cv} target="_blank" rel="noreferrer"><Download/> CV</a>
      </div>
      <div id="dock-destinations" className="dock-reveal" inert={!expanded} aria-hidden={!expanded}>
        <div className="dock-clip">
        <div className="dock-destinations">
        {links.map(([id,label],index)=>{
          const Icon = destinationIcons[index];
          return <Link key={id} href={"/#"+id} aria-current={active===id?"location":undefined}
          style={{transitionDelay:index*10+"ms"}} onClick={()=>setExpanded(false)}>
          <span className="destination-icon"><Icon aria-hidden="true"/></span>
          <span>{label}</span><ArrowUpRight className="destination-arrow" aria-hidden="true"/>
        </Link>})}
        <button style={{transitionDelay:"110ms"}} onClick={()=>open("recruiter")}><span className="destination-icon"><BriefcaseBusiness aria-hidden="true"/></span><span>Recruiter overview</span><ArrowUpRight className="destination-arrow" aria-hidden="true"/></button>
        <Link style={{transitionDelay:"120ms"}} href="/credentials" onClick={()=>setExpanded(false)}><span className="destination-icon"><BadgeCheck aria-hidden="true"/></span><span>Credentials</span><ArrowUpRight className="destination-arrow" aria-hidden="true"/></Link>
        <button style={{transitionDelay:"130ms"}} onClick={()=>{choose("auto");setExpanded(false);toggle.current?.focus()}}><span className="destination-icon"><Moon aria-hidden="true"/></span><span>Follow Cairo time</span></button>
        </div>
        </div>
      </div>
    </nav>
    {dev && <button className="dev-exit" onClick={()=>setDev(false)}>Exit developer mode ×</button>}
    <dialog ref={dialog} className="palette" aria-label="Moscow shortcuts" onClick={e=>{if(e.target===dialog.current)close()}}>
      <div className="palette-inner">
        <header><strong>{panel==="terminal"?"Moscow terminal":"Recruiter overview"}</strong><span>Cairo · {time}</span><button aria-label="Close panel" onClick={close}><X/></button></header>
        {panel==="terminal" && <ConsolePanel/>}
        {panel==="recruiter" && <div className="brief">
          <h2>Marwan Abdelaal</h2><strong>Software engineer · Cairo, Egypt</strong>
          <p>GIU · Software Engineering, 2028 · IT Security minor</p>
          <p>At FlyRank AI I built billing, scheduling and AI systems. I also teach practical labs for 20+ students at ICTeam El Komy.</p>
          <p>I led the eight-person WAYORA team and a team of ten on GIU Nexus.</p>
          <p>TypeScript · NestJS · React · PostgreSQL · MongoDB · Python</p>
          <div className="actions"><a href={cv} download>Download CV</a><a href={"mailto:"+profile.email}>Email me</a><a href="/credentials">Credentials</a></div>
        </div>}
      </div>
    </dialog>
    {notice && <span className="unlock" role="status">★ {notice} unlocked</span>}
  </>;
}
