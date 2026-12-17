"use client";

import {useEffect,useState} from "react";
import {profile} from "@/lib/data/profile";
import {projects} from "@/lib/data/projects";

type Feed={
  repos?:{name:string;url:string;description?:string;language?:string;updated?:string}[];
  languages?:[string,number][];
  changes:{url:string;repo:string;title:string;date:string}[]|null;
};
const saved=projects.flatMap(p=>p.github && !/\/marwan-portfolio(?:[/.?#]|$)/i.test(p.github)?[{name:p.title,url:p.github}]:[]).slice(0,5);
export default function Activity(){
  const [feed,setFeed]=useState<Feed|null>(null);
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/api/activity",{signal:controller.signal})
      .then(r=>{if(!r.ok)throw Error();return r.json()})
      .then(setFeed).catch(()=>{if(!controller.signal.aborted)setFeed({changes:null})});
    return ()=>controller.abort();
  },[]);
  return <section className="feature-band" id="github"><div>
    <p className="uppercase">GitHub · public activity</p>
    <h2>What I’ve been shipping</h2>
    {!feed?<p role="status">Checking GitHub…</p>:<>
      <div className="activity-columns">
        <div><h3>{feed.repos?.length?"Recently updated repositories":"Selected repositories"}</h3>
          {(feed.repos?.length?feed.repos:saved as NonNullable<Feed["repos"]>).map(r=><a key={r.url} target="_blank" rel="noreferrer" href={r.url}><strong>{r.name} ↗</strong>{r.description && <span>{r.description}</span>}
            {(r.language || r.updated) && <small>{[r.language,r.updated && "Pushed "+r.updated].filter(Boolean).join(" · ")}</small>}</a>)}
        </div>
        <div><h3>Recent commits</h3>
          {feed.changes?.length?feed.changes.map(c=><a key={c.url} target="_blank" rel="noreferrer" href={c.url}><small>{c.repo} · {c.date}</small>{c.title}</a>):<p>{feed.changes ? "No recent public commits found." : "Commit history is unavailable here right now."}</p>}
        </div>
      </div>
      {!!feed.languages?.length && <div className="repo-stats"><b>Repositories by primary language</b>{feed.languages.map(([label,count])=><span key={label}>{label} · {count}</span>)}</div>}
    </>}
    <a className="github-link" href={profile.github} target="_blank" rel="noreferrer">View GitHub profile ↗</a>
  </div></section>;
}
