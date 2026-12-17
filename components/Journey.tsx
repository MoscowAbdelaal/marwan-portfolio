"use client";

import {useState} from "react";

const stages=[
  ["Early code","Building my first playable projects","In JavaFX, every turn had to update the board, check the rules and keep the interface in sync. I started separating the game logic from what the player sees.","clash-of-clans"],
  ["2024","Learning to explain the fix","I started teaching practical labs at ICTeam El Komy. Explaining a bug to a student forces me to slow down and show how I found it.",""],
  ["GIU Nexus","Leading a team of ten","We built a career platform that extracts skills from profiles and matches candidates with opportunities. I had to think about how ten people’s contributions would fit together.","giu-nexus"],
  ["FlyRank","Building systems that retry","During my 2026 internship I worked on metering, billing and scheduled posts. A retry is a very different problem when it could charge a customer twice.","billing-engine"],
  ["WAYORA","Eight people, one booking flow","I led our team through the backend and final integration milestones, reviewing feature branches and bringing authentication, bookings and payments together.","wayora"],
];
const events=[
  ["Cinema","Cairo International Film Festival","In 2026 I managed guest flow at screenings, directing people through busy festival venues."],
  ["Live music","madinaty winter music festival: Tamer Hosny's performance.","In December 2026 I helped organize the concert, managed the gates and guided crowds through arrivals and departures."],
  ["Race day","Alexandria 21K & Baheya Charity Marathon","In Alexandria I coordinated traffic with local authorities. At Baheya the following year, I managed the team guiding runners along the route."],
];
export function Journey(){
  const [i,select]=useState(4);
  const [when,title,text,id]=stages[i];
  return <section id="journey" className="feature-band">
    <div><p className="uppercase">My journey</p><h2>From game loops to flight bookings</h2>
      <div className="rail">{stages.map(([name],n)=><button key={name} aria-pressed={n===i} onClick={()=>select(n)}>{name}</button>)}</div>
      <article aria-live="polite" key={when}><h3>{title}</h3><p>{text}</p>
        {id?<button onClick={()=>window.dispatchEvent(new CustomEvent("moscow:project",{detail:id}))}>See project ↗</button>:<a href="#experience">Teaching experience ↓</a>}
      </article>
    </div>
  </section>
}
export function AfterHours(){
  const [i,set]=useState(0);
  return <section id="after-hours" className="feature-band"><div>
    <p className="uppercase">After hours</p><h2>On the ground in Egypt</h2>
    <div className="rail">{events.map(([label],n)=><button key={label} aria-pressed={i===n} onClick={()=>set(n)}>{label}</button>)}</div>
    <article key={i} aria-live="polite"><h3>{events[i][1]}</h3><p>{events[i][2]}</p></article>
  </div></section>
}
