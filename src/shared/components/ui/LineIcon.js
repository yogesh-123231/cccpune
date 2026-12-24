const paths = {
  chart: "M3 32h8v15H3z M11 34l9-5 12 3q5 2 0 5l-10-1 M11 44l18 4 19-12q2-5-4-4l-10 5 M13 28V7h26v21 M10 7V3h32v4z M18 25v-6h4v6z M25 25V15h4v10z M32 25V11h3v14z",
  target: "M32 8A21 21 0 1 0 45 21 M28 15a14 14 0 1 0 10 10 M26 22a7 7 0 1 0 5 5 M24 28L46 6 M36 16V9l7-7v7h7l-7 7z",
  trophy: "M12 4h28v10q0 15-14 19-14-4-14-19z M12 8H4q0 16 11 16 M40 8h8q0 16-11 16 M23 33v7l-7 4h20l-7-4v-7 M14 44h24v5H14z M26 9l3 5 6 1-5 5 1 6-5-3-5 3 1-6-5-5 6-1z",
  research: "M26 34H4V6h43v23 M4 27h17 M19 34l-2 7h12 M11 41h20 M10 21l7-8 5 4 6-7 M42 30a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M39 38l9 9-3 3-10-10",
  support: "M10 23a9 9 0 0 1 18 0v4q0 9-9 9t-9-9z M10 23l8-5 10 5 M6 24a13 13 0 0 1 26 0v6l-10 1 M6 23H3v7h4z M14 35L4 40v9h30v-9l-10-5 M14 36l5 8 5-8 M25 11V3h24v15h-9l-5 5v-5h-4 M31 8h12 M34 12h9",
  phone: "M5 10l8-4 7 12-5 5q4 9 14 14l5-5 12 7-4 8Q17 50 5 10z M24 4h25v18H36l-7 6v-6h-5z M30 10h13 M30 15h8",
  chat: "M16 24C6 3 48-4 49 15q0 10-8 12l3 6-10-4h-3 M3 33c0-15 28-15 28 0q0 11-16 11L6 49l2-8q-5-3-5-8z M10 32h14 M11 36h9 M23 13h17 M24 18h12",
  pin: "M26 43S10 27 10 18a16 16 0 0 1 32 0q0 9-16 25z M33 18a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M17 38C-5 42 9 49 26 49s31-7 9-11",
};

export default function LineIcon({ name, size = 52, className }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
