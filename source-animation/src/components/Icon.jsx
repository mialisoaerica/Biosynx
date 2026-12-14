import React from 'react';
const paths = {
  leaf: <><path d="M20.8 3.4C12.5 3.8 5.4 5.3 4.2 11c-.9 4.2 1.8 6.7 5.1 6.3 5.3-.6 8.9-6.3 11.5-13.9Z"/><path d="M3 21c2.4-5.4 6.2-8.7 11.7-11.8"/></>,
  heat: <><path d="M8.3 14.4a4.7 4.7 0 1 1 7.4 0c-1 1-1.5 1.8-1.5 3h-4.4c0-1.2-.5-2-1.5-3Z"/><path d="M10 20h4M12 2v2M4.9 5l1.4 1.4M3 11h2M19 11h2M17.7 6.4 19.1 5"/></>,
  signal: <><path d="M4.6 9a10.5 10.5 0 0 1 14.8 0M7.8 12.2a5.9 5.9 0 0 1 8.4 0M10.8 15.3a1.7 1.7 0 0 1 2.4 0M12 19h.01"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
  cycle: <><path d="M20 7h-5l2-2M4 17h5l-2 2"/><path d="M5 9a7 7 0 0 1 12-2l1 1M19 15a7 7 0 0 1-12 2l-1-1"/></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  chevron: <path d="m7 10 5 5 5-5"/>,
};

export function Icon({ name, size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name] || paths.leaf}
    </svg>
  );
}
