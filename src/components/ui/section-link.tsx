"use client";

import type { MouseEvent } from "react";
import Link from "next/link";

type SectionLinkProps = {
  id: string; // id السكشن اللي بننزل له
  label: string;
  className?: string;
  onClick?: () => void;
};

// لينك بينزل للسكشن بنعومة. المسافة بتاعة الـ navbar جاية من scroll-mt اللي على السكشن
export function SectionLink({ id, label, className, onClick }: SectionLinkProps) {
  const goToSection = (e: MouseEvent<HTMLAnchorElement>) => {
    // Ctrl أو Shift + ضغطة: سيب المتصفح يفتح تاب جديد عادي
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    onClick?.();

    const section = document.getElementById(id);
    if (!section) return;

    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <Link href={`/#${id}`} onClick={goToSection} className={className}>
      {label}
    </Link>
  );
}
