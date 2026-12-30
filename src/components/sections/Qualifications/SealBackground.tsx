import { Backdrop } from "@/components/ui/backdrop";

const round = (value: number) => Math.round(value * 10) / 10;

// ===== الخطوة 1: دايرة متموجة، زي الزخرفة اللي على الشهادات =====
function createRose(radius: number, wave: number, lobes: number) {
  let d = "";
  for (let i = 0; i <= 360; i++) {
    const angle = (i / 360) * 2 * Math.PI;
    const r = radius * (1 + wave * Math.sin(lobes * angle));
    d += `${i ? "L" : "M"}${round(400 + r * Math.cos(angle))} ${round(400 + r * Math.sin(angle))}`;
  }
  return `${d}Z`;
}

// ===== الخطوة 2: تلات حلقات جوه بعض. copies هي عدد النسخ في كل حلقة =====
const RINGS = [
  { id: "seal-outer", d: createRose(330, 0.17, 16), lobes: 16, copies: 10, seconds: 160, reverse: false },
  { id: "seal-middle", d: createRose(200, 0.26, 10), lobes: 10, copies: 8, seconds: 120, reverse: true },
  { id: "seal-inner", d: createRose(90, 0.4, 6), lobes: 6, copies: 6, seconds: 90, reverse: false },
];

// ===== الخطوة 3: الرسم. بنرسم الشكل مرة، ونلف نسخ منه بدل ما نكرر المسار =====
export default function SealBackground() {
  return (
    <Backdrop className="absolute top-[70%] left-full size-140 -translate-1/2 overflow-hidden min-[810px]:top-[76%] min-[810px]:left-[92%] min-[810px]:size-175 min-[1200px]:top-1/2 min-[1200px]:left-[82%] min-[1200px]:size-205">
      <svg viewBox="0 0 800 800" fill="none" className="size-full stroke-[#dde5e4]">
        <defs>
          {RINGS.map((ring) => (
            <path key={ring.id} id={ring.id} d={ring.d} />
          ))}
        </defs>
        {RINGS.map((ring) => (
          <g
            key={ring.id}
            className="origin-[400px_400px] animate-spin group-data-paused:[animation-play-state:paused] motion-reduce:animate-none"
            style={{
              animationDuration: `${ring.seconds}s`,
              animationDirection: ring.reverse ? "reverse" : "normal",
            }}
          >
            {Array.from({ length: ring.copies }, (_, i) => (
              <use
                key={i}
                href={`#${ring.id}`}
                transform={`rotate(${round((-360 * i) / (ring.copies * ring.lobes) * 100) / 100} 400 400)`}
              />
            ))}
          </g>
        ))}
      </svg>
    </Backdrop>
  );
}
