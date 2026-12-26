/** Small inline icons. Decorative: the text beside each one carries the meaning. */
type P = { size?: number };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false }) as const;

export function IconGitHub({ size = 18 }: P) {
  return (
    <svg {...base(size)} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}
export function IconLinkedIn({ size = 18 }: P) {
  return (
    <svg {...base(size)} fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.83v1.5h.05c.53-1 1.84-1.75 3.37-1.75 3.6 0 4.25 2.37 4.25 5.45v5.8h-4v-5.14c0-1.23-.02-2.8-1.7-2.8-1.71 0-1.97 1.33-1.97 2.71v5.23h-3.83v-11z" />
    </svg>
  );
}
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export function IconMail({ size = 18 }: P) {
  return (
    <svg {...base(size)} {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
    </svg>
  );
}
export function IconDownload({ size = 18 }: P) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
    </svg>
  );
}
export function IconArrow({ size = 16 }: P) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" />
    </svg>
  );
}
export function IconOut({ size = 14 }: P) {
  return (
    <svg {...base(size)} {...stroke}>
      <path d="M8 16 16.5 7.5M9 7h8v8" />
    </svg>
  );
}
