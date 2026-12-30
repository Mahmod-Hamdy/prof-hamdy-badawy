import type { CSSProperties } from "react";
import { Backdrop } from "@/components/ui/backdrop";

// صفحة شهر: 5 أسابيع × 7 أيام، والأيام الحقيقية من 1 لـ 31
const DAYS = Array.from({ length: 35 }, (_, i) => i - 1);

// كل يوم بينوّر لحظة، واحد ورا التاني
export default function MonthBackground() {
  return (
    <Backdrop className="absolute inset-x-0 top-0 grid h-115 grid-cols-7 grid-rows-5 gap-2.5 overflow-hidden p-2.5 min-[810px]:h-160 min-[1200px]:h-full">
      {DAYS.map((day) => {
        const isReal = day >= 1 && day <= 31;
        return (
          <div
            key={day}
            className={`relative rounded-xl border border-[#234f58] ${isReal ? "opacity-75" : "opacity-25"}`}
          >
            {isReal && (
              <div
                className="absolute inset-0 animate-month-day rounded-[11px] bg-petrol-line opacity-0 group-data-paused:[animation-play-state:paused] motion-reduce:animate-none"
                style={{ "--day-delay": `${Math.round((day - 1) * 8) / 10}s` } as CSSProperties}
              />
            )}
          </div>
        );
      })}
    </Backdrop>
  );
}
