import { Backdrop } from "@/components/ui/backdrop";

const WIDTH = 1400; // عرض الورقة، وبعدها الرسمة بتتكرر
const HEIGHT = 220;

// كل موجة: عدد التكرارات، والارتفاع، وبداية الموجة
const WAVES = [
  [11, 4, 0.3],
  [17, 3.4, 1.9],
  [29, 3, 4.1],
  [41, 2.4, 2.2],
  [67, 1.8, 5.3],
];

// كل خط: مكانه، وقوة الموجات، والطلعات (المكان، والارتفاع، والعرض)
const HEART = { base: 82, power: 1, bumps: [[270, 34, 26], [640, 27, 22], [1090, 38, 30]] };
const WOMB = { base: 186, power: 0.28, bumps: [[230, 46, 52], [600, 40, 48], [1040, 50, 56]] };

const round = (value: number) => Math.round(value * 10) / 10;

// ===== الخطوة 1: خط نبض الجنين فوق، والانقباضات تحت، زي ورقة الـ CTG =====
function createTrace({ base, power, bumps }: typeof HEART) {
  let d = "";
  for (let x = 0; x <= WIDTH; x += 4) {
    let y = base;
    for (const [count, height, start] of WAVES) {
      y += height * power * Math.sin((2 * Math.PI * count * x) / WIDTH + start);
    }
    for (const [center, height, spread] of bumps) {
      y -= height * Math.exp(-((x - center) ** 2) / (2 * spread * spread));
    }
    d += `${x ? "L" : "M"}${x} ${round(y)}`;
  }
  return d;
}

// ===== الخطوة 2: مربعات الورقة. كل خامس خط أوضح من الباقي =====
function createGrid(major: boolean) {
  let d = "";
  for (let i = 0; i < WIDTH / 20; i++) {
    if ((i % 5 === 0) === major) d += `M${i * 20} 0V${HEIGHT}`;
  }
  for (let i = 0; i < 12; i++) {
    if ((i % 5 === 0) === major) d += `M0 ${i * 20}H${WIDTH}`;
  }
  return d;
}

const SHEET = {
  minorGrid: createGrid(false),
  majorGrid: createGrid(true),
  heart: createTrace(HEART),
  womb: createTrace(WOMB),
};

// ===== الخطوة 3: الرسم. ورقتين جنب بعض عشان الحركة تلف من غير ما تقطع =====
export default function TraceBackground() {
  return (
    <Backdrop className="absolute bottom-115 left-0 h-27.5 w-full overflow-hidden mask-[linear-gradient(90deg,transparent_0%,#000_14%,#000_80%,transparent_100%)] min-[810px]:top-5 min-[810px]:bottom-auto min-[810px]:h-37.5 min-[810px]:w-[56%] min-[1200px]:top-7 min-[1200px]:h-41">
      <div className="flex h-full w-700 animate-trace will-change-transform group-data-paused:[animation-play-state:paused] motion-reduce:animate-none">
        {["first", "second"].map((sheet) => (
          <svg
            key={sheet}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            fill="none"
            className="h-full w-350 flex-none [&_path]:[vector-effect:non-scaling-stroke]"
          >
            <path d={SHEET.minorGrid} className="stroke-petrol-line" opacity={0.35} />
            <path d={SHEET.majorGrid} className="stroke-petrol-line" opacity={0.9} />
            <path d={SHEET.heart} className="stroke-mist" strokeWidth={2} strokeLinejoin="round" />
            <path d={SHEET.womb} className="stroke-mist" strokeWidth={2} strokeLinejoin="round" opacity={0.45} />
          </svg>
        ))}
      </div>
    </Backdrop>
  );
}
