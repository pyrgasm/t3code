import type { ReactNode } from "react";

/** "Created: 2d • 15h": the thread's age, dimmed, before the time of its last message. */
export function CreatedAndLastTime(props: { created: ReactNode; last: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="text-muted-foreground/55">Created: {props.created}</span>
      <span aria-hidden className="text-muted-foreground/35">
        •
      </span>
      {props.last}
    </span>
  );
}
