"use client";
import {useEffect,useRef,useState} from "react";
import { Mic, Square } from "lucide-react";

type Recognition = {
  lang:string;
  onresult:(e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void;
  onerror:(e:{error:string})=>void;
  onend:()=>void;
  start:()=>void;
  abort:()=>void;
};
type Browser = Window & {
  SpeechRecognition?:new()=>Recognition;
  webkitSpeechRecognition?:new()=>Recognition;
};
export default function Voice({dictate,busy}:{dictate:(s:string)=>void;busy:boolean}){
  const [status,setStatus]=useState("");
  const [listening,setListening]=useState(false);
  const mic=useRef<Recognition|null>(null);
  useEffect(()=>()=>{
    mic.current?.abort();
  },[]);
  function record(){
    if(listening){mic.current?.abort();return}
    const browser=window as Browser;
    const Engine=browser.SpeechRecognition||browser.webkitSpeechRecognition;
    if(!Engine){setStatus("Voice input isn’t supported in this browser. You can still type.");return}
    try {
      const session=new Engine();
      mic.current=session;
      session.lang=navigator.language || "en-US";
      session.onresult=e=>{dictate(e.results[0][0].transcript);setStatus("Review your message before sending.")};
      session.onerror=e=>setStatus(e.error==="aborted"?"":e.error==="not-allowed"?"Microphone permission was denied.":"Couldn’t hear that. Try again or type instead.");
      session.onend=()=>{setListening(false);mic.current=null};
      session.start();setStatus("");setListening(true);
    }catch{setListening(false);setStatus("Voice input unavailable. Try typing.")}
  }
  return <>
    <button type="button" className="absolute bottom-2 end-2 grid size-10 place-items-center rounded-full bg-zinc-800 text-zinc-100 disabled:opacity-40"
      disabled={busy} onClick={record} aria-label={listening?"Stop dictation":"Dictate message"} title={listening?"Stop dictation":"Dictate message"}>
      {listening?<Square size={18}/>:<Mic size={18}/>}
    </button>
    <span role="status" className="sr-only">{listening?"Listening…":status}</span>
    {status && !listening && <span aria-hidden="true" className="absolute bottom-full end-0 z-10 mb-2 max-w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm shadow">{status}</span>}
  </>;
}
