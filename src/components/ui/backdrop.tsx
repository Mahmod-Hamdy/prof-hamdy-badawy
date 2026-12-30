"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "motion/react";

type BackdropProps = {
  className?: string;
  label?: string; // لو الرسمة ليها معنى (زي الخريطة). من غيره بتبقى زينة
  children: ReactNode;
};

// غلاف الخلفيات المرسومة: بيوقف حركتها لما تبعد عن الشاشة
export function Backdrop({ className = "", label, children }: BackdropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "80px" });

  return (
    <div
      ref={ref}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      data-paused={inView ? undefined : ""}
      className={`group pointer-events-none ${className}`}
    >
      {children}
    </div>
  );
}
