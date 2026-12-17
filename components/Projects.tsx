"use client";

import CaseStudy from "./CaseStudy";
import { useState,useEffect } from "react";
import { projects } from "@/lib/data/projects";
import { ArrowUpRight, Plane, AudioLines, ScanLine, Utensils, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type Project = typeof projects[number];
const filters = [
  { label: "All work", matches: () => true },
  { label: "Live apps", matches: (p: Project) => Boolean(p.live) },
  { label: "GitHub", matches: (p: Project) => Boolean(p.github) },
];
const icons: Record<string, typeof Plane> = {
  wayora: Plane, "ai-meeting-assistant": AudioLines, "image-understanding": ScanLine, restaurant: Utensils,
};

export default function Projects() {
  const [filter, setFilter] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(()=>{
    function select(id:string){
      const project=projects.find(p=>p.id===id);
      if(!project)return;
      setFilter(0);setExpanded(false);setQuery(project.title);
      requestAnimationFrame(()=>document.getElementById("projects")?.scrollIntoView());
    }
    const initial=new URLSearchParams(location.search).get("work");
    const listener=(e:Event)=>select((e as CustomEvent<string>).detail);
    if(initial)select(initial);
    window.addEventListener("moscow:project",listener);
    return ()=>window.removeEventListener("moscow:project",listener);
  },[]);
  const results = projects.filter(filters[filter].matches).filter(p =>
    [p.title,p.highlight,...p.tech,p.description].join(" ").toLowerCase().includes(query.trim().toLowerCase()));

  const visible = expanded || filter || query ? results : results.slice(0,4);
  return (
    <section id="projects" className="work">
      <div>
        <header>
          <div><p className="uppercase">Project index</p><h2>Selected work</h2></div>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(({label,matches}, i) => (
              <button key={label} aria-pressed={filter === i} onClick={() => { setFilter(i); setExpanded(false); }}>
                {label} <small>{projects.filter(matches).length}</small>
              </button>
            ))}
          </div>
        </header>
        <div className="finder">
          <input type="search" aria-label="Search projects" placeholder="Search projects or technologies…" value={query} onChange={e=>setQuery(e.target.value)} />
          <span aria-live="polite">{visible.length} of {results.length} shown</span>
        </div>
        {!results.length && <button className="more" onClick={()=>{setQuery(""); setFilter(0)}}>No matches. Reset search ↺</button>}
        <div className="portfolioGrid">
          {visible.map(p => {
            const Icon = icons[p.id] || Terminal;
            return (
              <article key={p.id} data-project={p.id}>
                <div className="symbol"><Icon /></div>
                <div>
                  <small>{p.highlight?.replace("Semester 5 · ","")}</small>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  {"details" in p && p.details && <details><summary>Engineering notes</summary>{p.details.map(note=><p key={note}>{note}</p>)}</details>}
                  <CaseStudy id={p.id}/>
                  <ul>{p.tech.map(t => <li key={t}><button title={"Filter by "+t} aria-pressed={query===t} onClick={()=>{
                    setQuery(query===t?"":t);
                    document.getElementById("projects")?.scrollIntoView();
                  }}>{t}</button></li>)}</ul>
                </div>
                <aside>
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live app <ArrowUpRight /></a>}
                  {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a>}
                </aside>
              </article>
            );
          })}
        </div>
        {!filter && !query && <button className="more" onClick={() => {
          if (expanded) document.getElementById("projects")?.scrollIntoView();
          setExpanded(!expanded);
        }}>{expanded ? "Show less ↑" : "View all " + projects.length + " projects ↓"}</button>}
      </div>
    </section>
  );
}
