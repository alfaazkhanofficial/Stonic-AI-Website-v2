import React from 'react';
type Props={name:string;size?:number};
const paths:Record<string,React.ReactNode>={
  windows:<><path d="M3 5.2 10.7 4v7H3z"/><path d="m12 3.8 9-1.3V11h-9z"/><path d="M3 12.5h7.7v7L3 18.3z"/><path d="M12 12.5h9v8.7l-9-1.3z"/></>,
  arrow:<><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
  play:<path d="m8 5 11 7-11 7z"/>,
  mic:<><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6"/></>,
  layers:<><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  cpu:<><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/></>,
  puzzle:<path d="M19 13h-2.2a2.8 2.8 0 1 0-5.6 0H9v-3H6.8a2.8 2.8 0 1 1 0-5.6H9V2h5v2.2a2.8 2.8 0 1 0 5.6 0V2H22v8h-3z"/>,
  shield:<><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/></>,
  github:<><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.7 1.2 15 3a13.3 13.3 0 0 0-7 0C5.3 1.2 3.2 2.5 3.2 2.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 7 19v3"/></>,
  monitor:<><rect x="3" y="3" width="18" height="13" rx="2"/><path d="M8 21h8M12 16v5"/></>,
  download:<><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v4h16v-4"/></>,
  check:<path d="m5 12 4 4L19 6"/>,
  menu:<><path d="M4 7h16M4 12h16M4 17h16"/></>,
  external:<><path d="M14 3h7v7M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>,
  orbit:<><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-28 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(52 12 12)"/></>
};
export default function Icon({name,size=20}:Props){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]||paths.orbit}</svg>}
