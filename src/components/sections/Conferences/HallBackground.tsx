import type { CSSProperties } from "react";
import * as motion from "motion/react-client";
import { Backdrop } from "@/components/ui/backdrop";

const ROWS = 6;
const LIT_SEATS = 14; // كرسي منوّر لكل مؤتمر

const round = (value: number) => Math.round(value * 10) / 10;

// ===== الخطوة 1: كراسي القاعة، صفوف نص دايرة حوالين المنصة =====
const SEATS = Array.from({ length: ROWS }, (_, row) => {
  const radius = 92 + row * 32;
  const count = 9 + row * 3;
  return Array.from({ length: count }, (_, i) => {
    const angle = Math.PI * (1.06 - (1.12 * i) / (count - 1));
    return { row, x: round(280 + radius * Math.cos(angle)), y: round(286 - radius * Math.sin(angle)) };
  });
}).flat();

// ===== الخطوة 2: الكراسي المنوّرة، متوزعة بالتساوي وبتنوّر بترتيب مخلوط =====
const STEP = SEATS.length / LIT_SEATS;
const LIT = new Map(
  Array.from({ length: LIT_SEATS }, (_, i): [number, number] => [
    Math.floor(i * STEP + STEP / 2),
    round((0.2 + ((i * 0.618) % 1) * LIT_SEATS * 0.13) * 100) / 100,
  ]),
);

// ===== الخطوة 3: الرسم =====
export default function HallBackground() {
  return (
    <Backdrop className="h-42.5 w-full min-[810px]:h-55 min-[1200px]:h-47.5">
      <motion.div
        className="size-full"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.35 }}
      >
        <svg viewBox="10 20 540 322" preserveAspectRatio="xMinYMax meet" className="size-full overflow-visible">
          {Array.from({ length: ROWS }, (_, row) => (
            <g
              key={row}
              className="animate-hall-row fill-line group-data-paused:[animation-play-state:paused] motion-reduce:animate-none"
              style={{ "--row-delay": `${round(row * 35) / 100}s` } as CSSProperties}
            >
              {SEATS.map((seat, i) =>
                seat.row === row && !LIT.has(i) ? <circle key={i} cx={seat.x} cy={seat.y} r={6} /> : null,
              )}
            </g>
          ))}
          {SEATS.map((seat, i) =>
            LIT.has(i) ? (
              <motion.circle
                key={i}
                cx={seat.x}
                cy={seat.y}
                className="fill-petrol motion-reduce:opacity-100! motion-reduce:[r:8.5px]!"
                variants={{ hidden: { r: 6, opacity: 0.15 }, shown: { r: 8.5, opacity: 1 } }}
                transition={{ duration: 0.45, delay: LIT.get(i) }}
              />
            ) : null,
          )}
          <rect x={256} y={274} width={48} height={12} rx={3} className="fill-petrol" />
        </svg>
      </motion.div>
    </Backdrop>
  );
}
