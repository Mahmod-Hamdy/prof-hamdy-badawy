"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionLink } from "@/components/ui/section-link";
import { SECTION_LINKS } from "@/lib/section-links";

// شكل واحد لخطين أيقونة القايمة
const ICON_LINE =
  "absolute left-1/2 h-0.5 w-6 -translate-1/2 rounded-[1px] bg-white transition-[top,rotate] duration-350 ease-menu motion-reduce:transition-none";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    // الارتفاع هنا ثابت، فالقايمة لما تفتح بتنزل فوق الصفحة ومابتزقهاش
    <div className="sticky top-0 z-10 h-16 w-full min-[1200px]:h-18">
      <nav
        className={`transition-colors duration-350 ease-menu min-[1200px]:h-18 ${
          open ? "bg-petrol-deep min-[1200px]:bg-petrol" : "bg-petrol"
        }`}
      >
        <div className="mx-auto w-full max-w-320 px-5 min-[810px]:px-8 min-[1200px]:flex min-[1200px]:h-18 min-[1200px]:items-center min-[1200px]:justify-between min-[1200px]:px-10">
          {/* ===== الخطوة 1: الاسم وزرار القايمة ===== */}
          <div className="flex h-16 items-center justify-between min-[1200px]:h-auto">
            <Link
              href="/"
              className="type-item-title whitespace-nowrap text-white transition-colors duration-200 ease-soft hover:text-coral"
            >
              Prof. Hamdy Badawy
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="nav-links"
              onClick={() => setOpen(!open)}
              className="relative size-11 cursor-pointer min-[1200px]:hidden"
            >
              <span aria-hidden="true" className={`${ICON_LINE} ${open ? "top-1/2 rotate-45" : "top-[40%]"}`} />
              <span aria-hidden="true" className={`${ICON_LINE} ${open ? "top-1/2 -rotate-45" : "top-[60%]"}`} />
            </button>
          </div>

          {/* ===== الخطوة 2: اللينكات. تحت 1200px بتتقفل وتتفتح من الزرار ===== */}
          <div
            id="nav-links"
            className={`grid transition-[grid-template-rows,visibility] duration-350 ease-menu motion-reduce:transition-none min-[1200px]:visible min-[1200px]:block ${
              open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
            }`}
          >
            <div className="min-h-0 overflow-hidden min-[1200px]:overflow-visible">
              <div className="flex flex-col items-start gap-5 pt-3 pb-7 min-[810px]:pb-8 min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:gap-7 min-[1200px]:p-0">
                {SECTION_LINKS.map((link) => (
                  <SectionLink
                    key={link.id}
                    id={link.id}
                    label={link.label}
                    onClick={closeMenu}
                    className="type-label whitespace-nowrap text-white transition-colors duration-200 ease-soft hover:text-coral"
                  />
                ))}
                <Button href="/#contact" label="Appointments" size="small" onClick={closeMenu} />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
