import { Backdrop } from "@/components/ui/backdrop";

// مركز المروحة: كل الأقواس والشعاع بيلفوا حواليه
const CENTER = { x: 300, y: -30 };
const EDGE = 38; // نص زاوية المروحة

const round = (value: number) => Math.round(value * 10) / 10;

// نقطة على بُعد معين من المركز وبزاوية معينة
function point(radius: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  return `${round(CENTER.x + radius * Math.sin(angle))} ${round(CENTER.y + radius * Math.cos(angle))}`;
}

function arc(radius: number, from = -EDGE, to = EDGE) {
  return `M${point(radius, from)}A${radius} ${radius} 0 0 0 ${point(radius, to)}`;
}

// ===== الخطوة 1: حدود المروحة وخطوط العمق =====
const SECTOR = `${arc(80)}L${point(600, EDGE)}A600 600 0 0 1 ${point(600, -EDGE)}Z`;
const DEPTHS = [160, 248, 336, 424, 512];

// ===== الخطوة 2: الأصداء. كل واحد: البُعد، وزاوية البداية والنهاية =====
const ECHOES = [
  [170, -20, 14], [205, -30, -4], [238, 6, 30], [262, -14, 10], [300, -32, -16],
  [318, -4, 26], [352, -24, 8], [388, 12, 34], [410, -30, -10], [446, -8, 18],
  [486, -26, -2], [520, 10, 32], [548, -18, 12],
];

// ===== الخطوة 3: الشعاع: 16 شريحة، كل واحدة أخف من اللي قبلها =====
const BEAM = Array.from({ length: 16 }, (_, i) => ({
  d: `M${CENTER.x} ${CENTER.y}L${point(620, -i * 1.5)}L${point(620, -(i + 1) * 1.5)}Z`,
  opacity: 0.2 * (1 - i / 16),
}));

// ===== الخطوة 4: الرسم =====
export default function ScanBackground() {
  return (
    <Backdrop className="h-67.5 w-full overflow-hidden min-[810px]:h-100 min-[1200px]:h-96.75">
      <svg viewBox="-75 0 750 580" preserveAspectRatio="xMidYMin meet" fill="none" className="size-full">
        <clipPath id="scan-sector">
          <path d={SECTOR} />
        </clipPath>
        <g className="stroke-[#b4c8c7]">
          <path d={SECTOR} strokeWidth={1.5} />
          {DEPTHS.map((radius) => (
            <path key={radius} d={arc(radius)} strokeDasharray="2 7" />
          ))}
          {ECHOES.map(([radius, from, to], i) => (
            <path
              key={radius}
              d={arc(radius, from, to)}
              strokeWidth={5 + (i % 3) * 3}
              strokeLinecap="round"
              opacity={0.35 + (i % 4) * 0.12}
            />
          ))}
        </g>
        <g clipPath="url(#scan-sector)">
          <g className="origin-[300px_-30px] animate-sweep group-data-paused:[animation-play-state:paused] motion-reduce:animate-none">
            {BEAM.map((slice) => (
              <path key={slice.d} d={slice.d} className="fill-petrol" opacity={slice.opacity} />
            ))}
            <path d={`M${CENTER.x} ${CENTER.y}V600`} className="stroke-petrol" strokeWidth={2} />
          </g>
        </g>
      </svg>
    </Backdrop>
  );
}
