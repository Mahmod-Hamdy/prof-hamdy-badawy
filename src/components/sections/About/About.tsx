import * as motion from "motion/react-client";
import { WordHeading } from "@/components/ui/word-heading";
import { REDUCE, fadeUp } from "@/lib/animations";
import MapBackground from "./MapBackground";

const FACTS = [
  { label: "Specialty", text: "Obstetrics, gynecology and infertility" },
  { label: "Rank", text: "Consultant since 2007" },
  { label: "Hospital", text: "Nouakchott hospital, Mauritania" },
  { label: "Registration", text: "Medical Syndicate since 1984, specialist register since 1990" },
];

// \u00a0 مسافة ثابتة، بتخلي "Prof. Hamdy" على سطر واحد دايمًا
const HEADING = "About Prof.\u00a0Hamdy";

// \u2060 حرف مش بيبان، بيمنع "Al-Azhar" إنها تتقسم على سطرين
const BIOGRAPHY =
  "Prof. Hamdy studied medicine at Zagazig University, graduating with honors, then took his master’s and doctorate in obstetrics, gynecology and infertility at Al-\u2060Azhar University. He joined the hospitals of Damietta as a resident in 1985, became a consultant in 2007, and has worked in Mauritania since 2009.";

export default function About() {
  return (
    <section
      id="about"
      className="flex scroll-mt-16 flex-col items-center gap-12 overflow-clip px-5 py-18 min-[810px]:scroll-mt-18 min-[810px]:gap-14 min-[810px]:px-8 min-[810px]:py-24 min-[1200px]:gap-18 min-[1200px]:px-10 min-[1200px]:pt-30"
    >
      <div className="relative z-1 flex w-full max-w-300 flex-col gap-6 min-[810px]:gap-8 min-[1200px]:flex-row min-[1200px]:gap-16">
        <div className="min-[1200px]:w-80 min-[1200px]:shrink-0">
          <WordHeading text={HEADING} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-10 min-[810px]:gap-14">
          <motion.p className={`type-lead text-pretty text-ink ${REDUCE}`} {...fadeUp({ duration: 0.8 })}>
            {BIOGRAPHY}
          </motion.p>

          <dl className="flex flex-col gap-5 min-[810px]:grid min-[810px]:grid-cols-[repeat(2,minmax(200px,1fr))] min-[810px]:gap-x-10 min-[810px]:gap-y-8">
            {FACTS.map((fact, i) => (
              <motion.div
                key={fact.label}
                className={`line-top flex flex-col gap-1.5 pt-4.5 ${REDUCE}`}
                {...fadeUp({ y: 20, duration: 0.6, delay: i * 0.08 })}
              >
                <dt className="type-small text-muted">{fact.label}</dt>
                <dd className="type-label text-ink">{fact.text}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      <MapBackground />
    </section>
  );
}
