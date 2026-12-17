export function MoscowRunner() {
  return (
    <svg className="moscow-runner" viewBox="0 0 104 84" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="54" cy="77" rx="31" ry="3" fill="currentColor" opacity=".14" stroke="none"/>
      <path className="speed-lines" d="M10 30h15M4 40h15M14 50h9" />
      <g className="sneaker">
        <path d="M49 54l-7 13"/>
        <path d="M37 64q15 0 15 9H36Z" fill="#fff9eb"/>
      </g>
      <g className="sneaker other">
        <path d="M62 54l4 13"/>
        <path d="M61 64q15 0 15 9H60Z" fill="#fff9eb"/>
      </g>
      <g className="runner-body">
        <path d="M77 39q12 6 16-8M34 37q-9-6-12 6"/>
        <rect x="31" y="9" width="49" height="49" rx="13" fill="#ff8156"/>
        <path d="M41 39V20l14 13 15-13v19" strokeWidth="5"/>
        <g className="runner-eyes" strokeWidth="4">
          <path d="M51 38v3m11-3v3"/>
        </g>
        <path d="M53 47q4 4 8 0" strokeWidth="2.5"/>
      </g>
    </svg>
  );
}

export function ReplyLoader() {
  return (
    <div role="status" className="reply-loader">
      <span className="sr-only">Moscow AI is preparing a reply</span>
      <MoscowRunner />
      <div aria-hidden="true"><i/><i/><i/></div>
    </div>
  );
}
