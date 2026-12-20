const paths = {
  code: <path d="m11 6-9 10 9 10M21 6l9 10-9 10" />,
  globe: <><circle cx="16" cy="16" r="12" /><ellipse cx="16" cy="16" rx="5" ry="12" /><path d="M4 16h24M7 9h18M7 23h18" /></>,
  people: <><circle cx="11" cy="9" r="4" /><circle cx="23" cy="8" r="3" /><path d="M3 28v-5a8 8 0 0 1 16 0v5M23 16a6 6 0 0 1 6 6v5" /></>,
  lock: <><rect x="6" y="13" width="20" height="16" rx="3" /><path d="M10 13V8a6 6 0 0 1 12 0v5M16 20v4" /></>,
};

export type IconKind = keyof typeof paths;

export default function Icon({ kind }: { kind: IconKind }) {
  return <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}
