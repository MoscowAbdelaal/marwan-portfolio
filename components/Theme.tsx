"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Mode = "auto" | "day" | "night";
const clock = new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const Theme = createContext({night:false, time:"", mode:"auto" as Mode, choose:(_mode:Mode)=>{void _mode}});
export const useTheme = () => useContext(Theme);

export default function ThemeProvider({children}:{children:React.ReactNode}) {
  const [mode,setMode] = useState<Mode>("auto");
  const [time,setTime] = useState("");
  useEffect(()=>{
    function tick(){setTime(clock.format(new Date()))}
    const frame=requestAnimationFrame(()=>{tick();
    try {
      const saved=localStorage.getItem("moscow-theme");
      if(saved==="night" || saved==="day") setMode(saved);
    } catch {}
    });
    const id=setInterval(tick,15000);
    return ()=>{cancelAnimationFrame(frame);clearInterval(id)};
  },[]);
  const night = mode==="night" || (mode==="auto" && !!time && (time<"06:00" || time>="18:00"));
  useEffect(()=>{document.documentElement.dataset.theme=night?"night":"day"},[night]);
  function choose(value:Mode){
    setMode(value);
    try {localStorage.setItem("moscow-theme",value)} catch {}
  }
  return <Theme.Provider value={{night,time,mode,choose}}>{children}</Theme.Provider>;
}
