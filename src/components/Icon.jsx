export const ICONS = {
  home: <path d="M3 11l9-7 9 7M5 10v10h14V10" />,
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-3 5-5 3 3-5z" /></>,
  users: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 8.5c1.4.3 2.5 1.6 2.5 3.1M18 20c0-2-.8-3.8-2-5" /></>,
  bookmark: <path d="M6 3h12v18l-6-4-6 4z" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="1.5" /><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
  trophy: <><path d="M8 21h8M12 17v4M6 4h12l-1 6a5 5 0 01-10 0z" /><path d="M6 6H4a2 2 0 002 4M18 6h2a2 2 0 01-2 4" /></>,
  file: <path d="M4 5h16M4 12h16M4 19h10" />,
  message: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />,
  bell: <><path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 01-3.4 0" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6V21a2 2 0 11-4 0v-.2a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.6-1H3a2 2 0 110-4h.2a1.7 1.7 0 001.6-1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.9.3H9a1.7 1.7 0 001-1.6V3a2 2 0 114 0v.2a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.9V9a1.7 1.7 0 001.6 1H21a2 2 0 110 4h-.2a1.7 1.7 0 00-1.6 1z" /></>,
};

export default function Icon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      {ICONS[name]}
    </svg>
  );
}