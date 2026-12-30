import * as motion from "motion/react-client";
import { WordHeading } from "@/components/ui/word-heading";
import { REDUCE } from "@/lib/animations";
import TimelineBar from "./TimelineBar";

// ===== الخطوة 1: خط السنين. كل سنة ومكانها من الشمال =====
const YEARS = [
  { year: 1985, left: "6.67%" },
  { year: 1995, left: "28.89%" },
  { year: 2005, left: "51.11%" },
  { year: 2015, left: "73.33%" },
  { year: 2025, left: "95.56%" },
];

// ===== الخطوة 2: الوظايف. الـ bar هو الشريط، والـ degree هي النقطة اللي عليه =====
const POSTS = [
  {
    years: "1983–1984",
    title: "House officer",
    place: "Zagazig University hospitals and Ministry of Health hospitals",
    bar: { center: "3.7%", width: "2.22%", duration: 0.5 },
    degree: { text: "Medical degree, December 1982", left: "2.04%", delay: 0.1 },
  },
  {
    years: "1985–1990",
    title: "Resident",
    place: "Damietta General Hospital and Kafr Saad Central Hospital",
    bar: { center: "13.89%", width: "11.11%", duration: 0.8 },
    degree: { text: "Master’s degree, November 1989", left: "17.41%", delay: 0.7 },
  },
  {
    years: "1990–1996",
    title: "Assistant specialist",
    place: "Kafr Saad Central Hospital",
    bar: { center: "25.19%", width: "13.33%", duration: 0.9 },
  },
  {
    years: "1996–2007",
    title: "Specialist",
    place: "Kafr Saad Central Hospital",
    bar: { center: "43.98%", width: "23.89%", duration: 1.2 },
    degree: { text: "Doctorate, November 2006", left: "55.19%", delay: 1.1 },
  },
  {
    years: "2007–2009",
    title: "Consultant",
    place: "Kafr Saad Central Hospital",
    bar: { center: "57.96%", width: "4.07%", duration: 0.6 },
  },
  {
    years: "2009–2014",
    title: "Consultant",
    place: "Mauritania, sent by the Egyptian Ministry of Foreign Affairs",
    bar: { center: "66.67%", width: "13.33%", duration: 0.9 },
  },
  {
    years: "Since 2015",
    title: "Consultant",
    place: "Nouakchott hospital, Mauritania",
    bar: { center: "86.67%", width: "26.67%", duration: 1.3, ongoing: true },
  },
];

export default function Career() {
  return (
    <section
      id="career"
      className="scroll-mt-16 overflow-clip bg-white px-5 py-18 min-[810px]:scroll-mt-18 min-[810px]:px-8 min-[810px]:py-24 min-[1200px]:px-10 min-[1200px]:py-30"
    >
      <div className="mx-auto flex max-w-300 flex-col gap-10 min-[810px]:gap-18">
        <div className="flex flex-col gap-4 min-[810px]:flex-row min-[810px]:items-end min-[810px]:gap-10 min-[1200px]:gap-16">
          <div className="min-w-0 min-[810px]:flex-1">
            <WordHeading
              text="He earned both higher degrees while working in hospital."
              className="text-balance text-ink"
            />
          </div>
          <p className="type-body text-pretty text-muted min-[810px]:w-65 min-[1200px]:w-90">
            Every post and degree since 1982, drawn to scale. Each dot is a degree.
          </p>
        </div>

        <div>
          {/* ===== الخطوة 3: السنين فوق ===== */}
          <div aria-hidden="true" className="flex min-[810px]:gap-7 min-[1200px]:gap-10">
            <div className="hidden h-7 shrink-0 min-[810px]:block min-[810px]:w-82.5 min-[1200px]:w-110" />
            <div className="relative h-7 flex-1">
              {YEARS.map(({ year, left }) => (
                <span key={year} className="type-year absolute top-0 -translate-x-1/2 text-muted" style={{ left }}>
                  {year}
                </span>
              ))}
            </div>
          </div>

          {/* ===== الخطوة 4: صف لكل وظيفة ===== */}
          <ol>
            {POSTS.map(({ years, title, place, bar, degree }) => (
              <li
                key={years}
                className="line-top flex flex-col pb-3 min-[810px]:flex-row min-[810px]:items-center min-[810px]:gap-7 min-[810px]:pb-0 min-[1200px]:gap-10"
              >
                <div className="flex w-full gap-3 pt-5 pb-2 min-[810px]:w-82.5 min-[810px]:shrink-0 min-[810px]:py-6.5 min-[1200px]:w-110 min-[1200px]:gap-6">
                  <p className="type-year w-23 shrink-0 text-muted">{years}</p>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="type-item-title text-ink">{title}</h3>
                    <p className="type-small text-pretty text-muted">{place}</p>
                    {degree && (
                      <p className="type-note flex items-center gap-2 pt-1.5 text-clay before:size-2.5 before:shrink-0 before:rounded-full before:bg-clay">
                        {degree.text}
                      </p>
                    )}
                  </div>
                </div>

                <div aria-hidden="true" className="relative h-12 w-full min-[810px]:h-auto min-[810px]:flex-1 min-[810px]:self-stretch">
                  {YEARS.map(({ year, left }) => (
                    <span key={year} className="absolute inset-y-0 w-px -translate-x-1/2 bg-petrol-tint" style={{ left }} />
                  ))}
                  <TimelineBar {...bar} />
                  {degree && (
                    <motion.span
                      className={`absolute top-1/2 z-1 size-3.5 -translate-1/2 rounded-full border-3 border-white bg-clay min-[810px]:size-4 ${REDUCE}`}
                      style={{ left: degree.left }}
                      initial={{ opacity: 0, scale: 0.3 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", duration: 0.5, bounce: 0.35, delay: degree.delay }}
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
