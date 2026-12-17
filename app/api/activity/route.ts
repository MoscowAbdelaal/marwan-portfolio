import { NextResponse } from "next/server";

const user="MoscowAbdelaal";
const api="https://api.github.com";
type Repo = {name:string;html_url:string;language:string|null;fork:boolean;description:string|null;pushed_at:string};
type Commit = {html_url:string;commit:{message:string;author:{date:string}};repository:{name:string}};

async function read(url:string) {
  const response=await fetch(url,{next:{revalidate:1800},signal:AbortSignal.timeout(7000),headers:{"User-Agent":"Marwan-Portfolio"}});
  if(!response.ok)throw new Error("Activity currently unavailable");
  return response;
}

async function repositories(){
  const rows:Repo[] = await (await read(api+"/users/"+user+"/repos?sort=pushed&per_page=100")).json();
  const own=rows.filter(r=>!r.fork && r.name.toLowerCase()!=="marwan-portfolio");
  const counts=new Map<string,number>();
  for(const repo of own){
    if(repo.language)counts.set(repo.language,(counts.get(repo.language)??0)+1);
  }
  return {
    repos:own.slice(0,5).map(r=>({name:r.name,url:r.html_url,description:r.description,language:r.language,updated:r.pushed_at?.slice(0,10)})),
    languages:[...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6)
  };
}

async function commits(){
  const data:{items:Commit[]} = await (await read(api+"/search/commits?q=author:"+user+"+-repo:"+user+"/marwan-portfolio&sort=author-date&order=desc&per_page=30")).json();
  return data.items.filter(c=>c.repository.name.toLowerCase()!=="marwan-portfolio").slice(0,10).map(c=>({url:c.html_url,repo:c.repository.name,title:c.commit.message.split("\n")[0].slice(0,110),date:c.commit.author.date.slice(0,10)}));
}

export async function GET(){
  const [info,changes]=await Promise.all([repositories().catch(()=>null),commits().catch(()=>null)]);
  return NextResponse.json({...info,changes},{headers:{"Cache-Control":info && changes?"public, max-age=120, s-maxage=1800, stale-while-revalidate=3600":"no-store"}});
}
