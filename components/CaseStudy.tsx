"use client";

import { useState } from "react";
import { Monitor, Server, Database, CreditCard } from "lucide-react";

const stories:Record<string,{challenge:string;lesson:string;steps:string[][]}> = {
  wayora:{
    challenge:"Eight people worked on one booking flow. The hardest part was agreeing on what happens between a seat being held and a payment being confirmed.",
    steps:[
      ["Next.js","Travelers choose a flight or room. Moderators manage only the airline or hotel assigned to them."],
      ["NestJS","The API checks roles and ownership. I reviewed changes against requirement IDs and Swagger contracts so separate features could connect."],
      ["MongoDB","Temporary holds protect inventory during checkout. An expired booking must release the seats or rooms it reserved."],
      ["Stripe","Signed test payment events update bookings. We rehearsed confirmation, expiration and cancellation with refunds."],
    ],
    lesson:"I learned to test the gap between two features. A payment can expire correctly while the inventory still shows a seat as taken.",
  },
  "ai-meeting-assistant":{
    challenge:"A meeting summary can be accurate and still leave everyone wondering who does what next.",
    steps:[["React","Sign in and submit a meeting transcript."],["Node.js","Request a structured summary and reuse cached results for 24 hours."],["Gemini","Extract decisions and assigned tasks from the transcript."],["Reminders","Daily checks surface overdue work. A PDF makes the summary easy to share."]],
    lesson:"Separating decisions from action items made it possible to do something useful with the output the next day.",
  },
  "billing-engine":{
    challenge:"A client retries a usage event after losing the network response. The second request must not create a second charge.",
    steps:[["Usage","The caller supplies an idempotency key for the usage event."],["API","The metering service applies quota and pricing rules."],["Storage","PostgreSQL records usage. Redis and BullMQ support background processing."],["Stripe","Test webhooks are signature-checked before billing state changes."]],
    lesson:"Test the same request twice and check the recorded usage, not just the response code.",
  },
  restaurant:{
    challenge:"The restaurant needs to hold a table during checkout without losing it for the evening if the guest leaves.",
    steps:[["Guest","Choose a table and optional menu pre-orders."],["Service","A common gateway interface lets tests use a mock provider."],["Deposit","The server checks the booking metadata and EGP 150 per guest. Food orders are separate."],["Checkout","Signed payment events confirm the table or release an expired reservation."]],
    lesson:"Keeping the gateway separate let the team exercise booking logic locally without making real payments.",
  }
};

const workflow=[
  ["01","Feature branch","Start from develop with a requirement ID, implement the feature and document the API."],
  ["02","Review","I reviewed pull requests against tests and Swagger documentation. PR #335 brought together evaluation seed data and hotel media."],
  ["03","Release","PR #336 merged develop into main. We continued checking the deployed application."],
  ["04","Follow-up","PR #339 introduced the same-origin API proxy. PR #340 merged develop into main again."],
];
export default function CaseStudy({id}:{id:string}){
  const story=stories[id];
  const [step,setStep]=useState(0);
  if(!story)return null;
  return <details className="case" onToggle={e=>{if(e.currentTarget.open)window.dispatchEvent(new Event("moscow:explore"))}}>
    <summary>Explore the architecture</summary>
    <p>{story.challenge}</p>
    <div className="nodes" role="group" aria-label="Architecture components">
      {story.steps.map(([name],i)=>{
        const Icon=[Monitor,Server,Database,CreditCard][i];
        return <button key={name} aria-pressed={step===i} onClick={()=>setStep(i)}><Icon size={18}/>{name}</button>
      })}
    </div>
    <div className="node-copy" aria-live="polite">{story.steps[step][1]}</div>
    <strong>What I took away</strong><p>{story.lesson}</p>
    {id==="wayora" && <details><summary>Behind the build · Pull requests</summary>
      {workflow.map(([number,title,text])=><p key={number}><b>{number} / {title}</b><br/>{text}</p>)}
    </details>}
  </details>
}
