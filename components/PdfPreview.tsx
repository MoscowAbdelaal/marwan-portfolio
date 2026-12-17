"use client";

import { useState } from "react";

export default function PdfPreview({file,title,inline=false}:{
  file:string; title:string; inline?:boolean;
}) {
  const [pending,setPending] = useState(true);
  return (
    <div className="relative h-full w-full">
      {pending && <div className="pdf-loader" role="status">
        <span className="sr-only">Loading {title}</span>
        <i/><i/><i/><i/><i/><i/>
      </div>}
      <object data={file} type="application/pdf" aria-label={title}
        onLoad={()=>setPending(false)} onError={()=>setPending(false)}
        className={`relative w-full h-full ${inline ? "pointer-events-none" : ""}`}>
        <p className="p-4 bg-zinc-950">Preview unavailable. <a className="underline" href={file} download>Download the PDF</a></p>
      </object>
    </div>
  );
}
