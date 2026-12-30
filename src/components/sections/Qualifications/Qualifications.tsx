import Image from "next/image";
import * as motion from "motion/react-client";
import { WordHeading } from "@/components/ui/word-heading";
import { REDUCE, ZOOM_OUT, fadeUp } from "@/lib/animations";
import SealBackground from "./SealBackground";

const DEGREES = [
  {
    year: 2006,
    title: "Doctorate in Obstetrics, Gynecology and Infertility",
    place: "Faculty of Medicine, Al-\u2060Azhar University",
  },
  {
    year: 1989,
    title: "Master’s in Obstetrics, Gynecology and Infertility",
    place: "Faculty of Medicine, Al-\u2060Azhar University",
  },
  {
    year: 1982,
    title: "Bachelor of Medicine and Surgery, very good with honors",
    place: "Faculty of Medicine, Zagazig University",
  },
];

export default function Qualifications() {
  return (
    <section
      id="qualifications"
      className="relative scroll-mt-16 overflow-clip px-5 py-18 min-[810px]:scroll-mt-18 min-[810px]:px-8 min-[810px]:py-24 min-[1200px]:px-10 min-[1200px]:py-30"
    >
      <SealBackground />
      <div className="relative z-1 mx-auto flex max-w-300 flex-col gap-10 min-[810px]:gap-14 min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:gap-16">
        <div className="relative h-85 shrink-0 overflow-clip rounded-xl bg-petrol-tint min-[810px]:h-130 min-[1200px]:h-160 min-[1200px]:flex-1">
          <motion.div className={`absolute inset-0 ${REDUCE}`} {...ZOOM_OUT}>
            <Image
              src="/dr-hamdy-office.jpg"
              alt="Prof. Hamdy Badawy at his desk beside an ultrasound machine"
              fill
              sizes="(min-width: 1200px) 693px, 100vw"
              className="object-cover object-[35%_center]"
            />
          </motion.div>
        </div>

        <div className="flex min-w-0 flex-col gap-10 min-[1200px]:flex-1">
          <WordHeading text="Degrees and registration" />

          <ul>
            {DEGREES.map((degree, i) => (
              <motion.li
                key={degree.year}
                className={`line-top flex gap-4 py-6 min-[810px]:gap-7 ${REDUCE}`}
                {...fadeUp({ delay: i * 0.12 })}
              >
                <p className="type-degree-year w-19 shrink-0 text-petrol min-[810px]:w-26">{degree.year}</p>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h3 className="type-item-title text-pretty text-ink">{degree.title}</h3>
                  <p className="type-body text-muted">{degree.place}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.p className={`type-body text-pretty text-muted ${REDUCE}`} {...fadeUp({ y: 16 })}>
            Registered with the Egyptian Medical Syndicate since March 1984, and on its register of
            specialists in obstetrics and gynecology since August 1990.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
