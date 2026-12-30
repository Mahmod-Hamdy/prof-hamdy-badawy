import * as motion from "motion/react-client";
import { Backdrop } from "@/components/ui/backdrop";

// ===== الخطوة 1: الأرض بين مصر وموريتانيا =====
// كل صف متكتوب hex، وكل bit فيه نقطة: 1 يعني أرض و0 يعني بحر
const LAND =
  "000001ffe0000001e,000087ffe0007009e,0001ffffe0000001e,0003ffffc0000001e,0007fffff0010003e,000fffffff07c003e,000fffffff87fc67e,000ffffffff7ffffe,001fffffffffffefe,003fffffffffffffe,007ffffffffffff7e,00fffffffffffff9e,01fffffffffffff8e,03fffffffffffffce,03fffffffffffffc6,07fffffffffffffe2,0ffffffffffffffe0,0fffffffffffffff0,1fffffffffffffff0,0fffffffffffffff8,0fffffffffffffff8,0fffffffffffffff8,0fffffffffffffffc,0fffffffffffffffe,0fffffffffffffffe,0fffffffffffffffe,0fffffffffffffffe,1fffffffffffffffe,0fffffffffffffffe";
const COLUMNS = 67;
const WIDTH = COLUMNS * 10;
const HEIGHT = 290;

function createLand() {
  let d = "";
  LAND.split(",").forEach((row, y) => {
    for (let x = 0; x < COLUMNS; x++) {
      const bit = (parseInt(row[x >> 2], 16) >> (3 - (x % 4))) & 1;
      if (bit) d += `M${x * 10 + 5} ${y * 10 + 5}h0`;
    }
  });
  return d;
}

const LAND_PATH = createLand();

// ===== الخطوة 2: المدينتين والطريق بينهم =====
const EGYPT = { x: 586.9, y: 63.5 };
const NOUAKCHOTT = { x: 45.5, y: 230.3 };
const ROUTE = `M${EGYPT.x} ${EGYPT.y}Q330 -20 ${NOUAKCHOTT.x} ${NOUAKCHOTT.y}`;

const CITIES = [
  { name: "Damietta, Egypt", point: EGYPT, shift: "-translate-x-1/2 translate-y-3.5", delay: 0.2 },
  { name: "Nouakchott, Mauritania", point: NOUAKCHOTT, shift: "translate-x-3.5 -translate-y-1/2", delay: 2.3 },
];

// ===== الخطوة 3: الرسم. الطريق بيترسم أول ما الخريطة تبان =====
export default function MapBackground() {
  return (
    <Backdrop
      label="Map of North Africa with a route from Damietta, Egypt to Nouakchott, Mauritania"
      className="w-full max-w-300 min-[1200px]:h-121.25"
    >
      <motion.div
        className="relative aspect-670/290 w-full"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.35 }}
      >
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} fill="none" className="size-full overflow-visible">
          <path d={LAND_PATH} className="stroke-line" strokeWidth={4.4} strokeLinecap="round" />
          <motion.path
            d={ROUTE}
            className="stroke-petrol motion-reduce:opacity-100! motion-reduce:[stroke-dasharray:none]!"
            strokeWidth={2.4}
            strokeLinecap="round"
            variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } }}
            transition={{
              pathLength: { duration: 2.2, delay: 0.3, ease: [0.5, 0, 0.2, 1] },
              opacity: { duration: 0.2 },
            }}
          />
          <circle cx={EGYPT.x} cy={EGYPT.y} r={5} className="fill-petrol" />
          <circle
            cx={NOUAKCHOTT.x}
            cy={NOUAKCHOTT.y}
            r={5}
            className="origin-center animate-map-ring fill-petrol [transform-box:fill-box] group-data-paused:[animation-play-state:paused] motion-reduce:hidden"
          />
          <circle cx={NOUAKCHOTT.x} cy={NOUAKCHOTT.y} r={5} className="fill-petrol" />
        </svg>

        {CITIES.map((city) => (
          <motion.span
            key={city.name}
            className={`absolute rounded-md bg-paper px-2.5 py-0.75 text-[15px] leading-5 font-medium whitespace-nowrap text-petrol motion-reduce:opacity-100! ${city.shift}`}
            style={{ left: `${(city.point.x / WIDTH) * 100}%`, top: `${(city.point.y / HEIGHT) * 100}%` }}
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
            transition={{ duration: 0.6, delay: city.delay }}
          >
            {city.name}
          </motion.span>
        ))}
      </motion.div>
    </Backdrop>
  );
}
