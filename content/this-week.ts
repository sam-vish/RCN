// The "This week" strip on the home page. This file is the only place to change what it says;
// the layout (components/home/GatheringTicker.tsx) adapts to whatever is listed here.
//
// items: "auto"  → every branch's next gathering, soonest first, worked out from the branch
//                  schedules (content/branches.data.ts, plus edits leaders make in /admin).
// items: [ … ]   → exactly these events, in this order. For example:
//
//   items: [
//     { name: "RCN Boston", detail: "Sunday Service · Sun 10:00 AM ET", href: "/branches/boston" },
//     { name: "Marching Orders", detail: "Registration is open", href: "/events/marching-orders", tag: "New" },
//   ],

export type ThisWeekItem = {
  name: string;
  detail: string;
  href: string;
  /** Small pill after the details, e.g. "Tonight". */
  tag?: string;
};

export const thisWeek: { label: string; items: "auto" | ThisWeekItem[] } = {
  label: "This week",
  items: "auto",
};
