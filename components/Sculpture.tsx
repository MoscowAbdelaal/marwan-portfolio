"use client";

import { useState } from "react";
import { useTheme } from "./Theme";
import { Moon, Sun } from "lucide-react";

const range = (n:number) => Array.from({length:n},(_,i)=>i);

export default function Cairo() {
  const {night,choose} = useTheme();
  const [sailing,setSailing] = useState(true);
  return <div className="cairo" data-night={night} data-sailing={sailing}>
    <svg viewBox="0 0 560 450" role="img" aria-label="An illustrated Cairo skyline with the pyramids, Cairo Tower and a felucca on the Nile">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="var(--sky)"/><stop offset="1" stopColor="var(--horizon)"/>
        </linearGradient>
        <pattern id="lattice" width="18" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 15 9 0 18 15 9 30Z" fill="#283458" stroke="#efaf73" strokeWidth="2"/>
        </pattern>
        <pattern id="windows" width="10" height="13" patternUnits="userSpaceOnUse">
          <rect width="4" height="6" fill="var(--lamp)"/>
        </pattern>
        <clipPath id="frame"><rect x="2" y="2" width="556" height="446" rx="28"/></clipPath>
      </defs>
      <g clipPath="url(#frame)">
        <rect width="560" height="370" fill="url(#sky)"/>
        <circle className="sun" cx="208" cy="186" r="95" fill="var(--sun)"/>
        {range(26).map(i=><circle key={i} cx={(i*131)%560} cy={12+i*i*13%208} r={i%3===0?2:1} fill="white" opacity={night?1:0}/>)}
        <g className="cloud" fill="#fff4cf">
          <path d="M5 112h19q4-19 22-15q14-34 41-6q20-4 27 13h23l8 8Z M394 165h26q11-26 34-16q17-32 42-3q21-1 27 19h50Z"/>
        </g>
        <g stroke="#18243b" fill="none" strokeWidth="3">
          {[0,1,2].map(i=><path key={i} transform={`translate(${205+i*33} ${91-i%2*26})`} d="M0 0q8-2 13 6q5-8 13-6"/>)}
        </g>
        <path fill="#c75c40" d="M-65 325 66 181 182 325M120 325 226 210 357 325"/>
        <path fill="#ffbd65" d="M-65 325 66 181 92 325M120 325 226 210 258 325"/>
        <path fill="#93444a" d="M0 314 153 152 311 314Z"/>
        <path fill="#ff974e" d="M0 314 153 152 185 314Z"/>
        <path fill="#f8d687" d="M137 169 153 152 170 169Z"/>
        <g stroke="#192645" strokeWidth="3">
          <path d="M363 337Q394 179 365 103H418Q390 179 422 337Z" fill="url(#lattice)"/>
          <path d="M392 85V24M385 78V55H399V78" fill="#f68645"/>
          <path d="M358 91H425L415 116H369Z" fill="#eb8f4b"/>
          <rect x="353" y="79" width="77" height="17" rx="5" fill="#ffcc73"/>
          <path d="M361 78V66H422V78Z" fill="url(#windows)"/>
          <path d="M356 87H427M365 104H419"/>
        </g>
        {[0,1].map(row=><g key={row}>
          {range(22).map(i=>{
            const h=18+((i+row*13)*37%68)*(row ? .65 : 1.35);
            return <g key={i} transform={`translate(${i*28-8} ${350-h-row*2})`}>
              <path d={`M0 0H8V-6H19V0H30V${h+4}H0Z`} fill={row?"#192644":"#56537a"}/>
              <rect x="4" y="4" width="21" height={h-8} fill="url(#windows)"/>
            </g>
          })}
        </g>)}
        <g fill="#14203a">
          <path d="M276 351V282Q276 255 298 245L302 229 306 245Q328 255 328 282V351M251 350V249L246 242H251V219L258 197 265 219V242H270L265 249V350M335 350V254L330 247H335V225L342 204 349 225V247H354L349 254V350"/>
          <path d="M0 344H560V356H0Z"/>
        </g>
        <rect y="354" width="560" height="96" fill="var(--river)"/>
        {range(87).map(i=><rect key={i} x={i*83%560} y={358+i*37%88} height="2.5" width={8+i%6*6} fill={i%4?"#c2d9db":"#ffbc67"} opacity=".68"/>)}
        <g className="boat" stroke="#18243b" strokeWidth="3" strokeLinejoin="round">
          <path d="M100 402 77 298 162 386Z" fill="#fff5d6"/>
          <path d="M90 393 55 383 77 321Z" fill="#fb744c"/>
          <path d="M48 399H171L152 413H66Z" fill="#1d2b4f"/>
        </g>
      </g>
      <rect x="2" y="2" width="556" height="446" rx="28" fill="none" stroke="#18243b" strokeWidth="4"/>
    </svg>
    <div className="sceneControls">
      <button onClick={()=>choose(night?"day":"night")}>{night?<Sun/>:<Moon/>}{night?"Day":"Night"}</button>
      <button onClick={()=>setSailing(!sailing)}>{sailing?"Pause":"Play"}</button>
    </div>
  </div>
}
