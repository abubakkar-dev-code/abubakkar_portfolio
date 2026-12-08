const marks = {
  github: <path fill="currentColor" stroke="none" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.12.68-3.78-1.32-3.78-1.32-.5-1.29-1.25-1.63-1.25-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.49-.28-5.11-1.24-5.11-5.54 0-1.22.44-2.23 1.15-3.01-.12-.28-.5-1.43.11-2.97 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.69.11 2.97.72.78 1.15 1.79 1.15 3.01 0 4.31-2.62 5.25-5.12 5.53.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />,
  linkedin: <><path d="M5 9v10M11 9v10m0-6a4 4 0 0 1 8 0v6" strokeWidth="3" /><circle cx="5" cy="5" r="1.5" fill="currentColor" stroke="none" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  phone: <path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2Z" />,
  social: <><path d="M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0Z" /><path d="M5 12h14M12 5c-4 4-4 10 0 14m0-14c4 4 4 10 0 14" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  up: <path d="M12 20V5m-6 6 6-6 6 6" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" />,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
  react: <><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" /></>,
  server: <><rect x="3" y="3" width="18" height="7" rx="1" /><rect x="3" y="14" width="18" height="7" rx="1" /><path d="M7 6.5h1m-1 11h1m4-11h5m-5 11h5" /></>,
  node: <><path d="m12 2 9 5v10l-9 5-9-5V7Z" /><path d="M11 8v7a2 2 0 0 1-4 0m10-5c-3-3-5 1-2 2 4 1 1 5-2 3" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
  mongo: <><path d="M12 2C7 7 5 11 7 15c1 2 3 3 5 3s4-1 5-3c2-4 0-8-5-13Z" /><path d="M12 8v14" /></>,
  ai: <path d="M12 2c0 7 3 10 10 10-7 0-10 3-10 10 0-7-3-10-10-10 7 0 10-3 10-10Z" />,
  git: <><circle cx="7" cy="5" r="2" /><circle cx="7" cy="19" r="2" /><circle cx="17" cy="7" r="2" /><path d="M7 7v10m0-4h5a5 5 0 0 0 5-4" /></>,
  cloud: <path d="M7 18a5 5 0 1 1 .7-10 6 6 0 0 1 11.6 2 4 4 0 0 1-.3 8Z" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
};

export default function Icon({ name, className }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {marks[name] ?? marks.code}
    </svg>
  );
}
