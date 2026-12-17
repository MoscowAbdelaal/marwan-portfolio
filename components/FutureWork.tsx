"use client";

import { useState } from "react";
import { ArrowUpRight, Armchair, CreditCard, Languages, RotateCcw, Sparkles } from "lucide-react";
import { exploring } from "@/lib/data/exploring";
import { profile } from "@/lib/data/profile";

function SeatDemo() {
  const [holder,setHolder] = useState("");
  const [blocked,setBlocked] = useState(false);
  return <>
    <div className="experiment-title"><Armchair/> Seat 12A · Cairo → Luxor</div>
    <p role="status">{!holder ? "One seat left. Who clicks first?" : blocked ?
      (holder === "You" ? "Moscow has to wait. You still hold 12A." : "You have to wait. Moscow still holds 12A.") :
      (holder === "You" ? "You’re holding 12A. Try booking as Moscow." : "Moscow is holding 12A. Try booking it yourself.")}</p>
    <div className="experiment-actions">
      {["You","Moscow"].map(name=><button key={name} disabled={holder===name} onClick={()=>holder ? setBlocked(true) : setHolder(name)}>{name === "You" ? "Book for me" : "Book for Moscow"}</button>)}
      {holder && <button onClick={()=>{setHolder("");setBlocked(false)}}><RotateCcw/> Expire hold</button>}
    </div>
  </>;
}

function PaymentDemo() {
  const [tries,setTries] = useState(0);
  return <>
    <div className="experiment-title"><CreditCard/> Test checkout · EGP 150</div>
    <p role="status">{tries} {tries===1 ? "request" : "requests"} · {tries ? "1 charge" : "0 charges"} · EGP {tries ? 150 : 0} paid</p>
    <p>{tries>1 ? "Same checkout ID. The server returns the first receipt." : "Try the same payment a few times. No real money moves."}</p>
    <div className="experiment-actions">
      <button onClick={()=>setTries(n=>n+1)}>{tries ? "Retry payment" : "Pay EGP 150"}</button>
      <button disabled={!tries} onClick={()=>setTries(0)}><RotateCcw/> Reset</button>
    </div>
  </>;
}

export default function FutureWork() {
  const [index,setIndex] = useState(0);
  const [arabic,setArabic] = useState(false);
  const topic = exploring[index];
  return <section id="future" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <p className="uppercase">Currently exploring</p>
      <h2 className="mt-3 mb-8">Moscow’s playground</h2>
      <div className="topic-switch" role="group" aria-label="Choose an experiment">
        {exploring.map((item,i)=><button key={item.label} aria-pressed={index===i} onClick={()=>setIndex(i)}>{item.label}</button>)}
      </div>
      <div className="lab" key={index}>
        <div>
          <h3>{topic.title}</h3>
          <p>{topic.copy}</p>
          <button className="ask-topic" onClick={()=>window.dispatchEvent(new CustomEvent("moscow:prompt",{detail:topic.question}))}>
            <Sparkles/> {index===2 ? "Try a bilingual prompt" : "Ask Moscow AI about this"} <ArrowUpRight/>
          </button>
        </div>
        <div className="experiment">
          <small>{index<2 ? "Interactive simulation" : index===2 ? "Language switch" : "My repositories"}</small>
          {index===0 && <SeatDemo/>}
          {index===1 && <PaymentDemo/>}
          {index===2 && <>
            <p lang={arabic?"ar":"en"} dir="auto">{arabic?"طب لو اتنين حجزوا آخر كرسي في نفس اللحظة، مين هياخده؟":"If two people book the last seat at the same time, who gets it?"}</p>
            <button onClick={()=>setArabic(!arabic)}><Languages/>{arabic?"Switch to English":"بالمصري"}</button>
          </>}
          {index===3 && <>
            <p>Pick a project and check out the code behind it.</p>
            <a href={profile.github+"?tab=repositories"} target="_blank" rel="noopener noreferrer">Browse GitHub <ArrowUpRight/></a>
          </>}
        </div>
      </div>
    </div>
  </section>;
}
