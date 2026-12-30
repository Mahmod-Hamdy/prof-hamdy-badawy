import Image from "next/image";
import * as motion from "motion/react-client";
import { WordHeading } from "@/components/ui/word-heading";
import { REDUCE, ZOOM_OUT, fadeUp } from "@/lib/animations";
import HallBackground from "./HallBackground";

const CONFERENCES = [
  {
    year: 2018,
    events: [
      {
        title: "New Developments in Reproduction in the 21st Century",
        text: "Obstetrics and Gynecology Department, Alexandria University, April 28–30",
      },
      {
        title: "Hysterectomy and Alternatives to Hysterectomy",
        text: "Obstetrics and Gynecology Department, Mansoura University, February 22–23",
      },
    ],
  },
  {
    year: 2017,
    events: [
      { title: "Obstetrics and Gynecology Department Conference", text: "May 25–27" },
      { title: "Obstetrics and Gynecology Department Conference", text: "March 31 – April 2" },
    ],
  },
  {
    year: 2015,
    events: [
      { title: "What’s New in Women’s Health", text: "Kasr Al-Ainy Faculty of Medicine, Cairo University, March" },
      {
        title: "Women’s Health Between Present and Future",
        text: "Kasr Al-Ainy Faculty of Medicine, Cairo University, March",
      },
    ],
  },
  {
    year: 2014,
    events: [
      {
        title: "Egyptian Fertility and Sterility Society Conference",
        text: "With the Damietta Medical Syndicate, July 26–27",
      },
      {
        title: "First, Second and Third Conferences on Anesthesia, Intensive Care and Pain",
        text: "Ras El Bar, Damietta",
      },
    ],
  },
  {
    year: 2000,
    events: [
      {
        title: "Reproduction in the New Millennium",
        text: "Egyptian Fertility and Sterility Society, September 21–22",
      },
    ],
  },
  {
    year: 1999,
    events: [
      { title: "What’s New in Infertility Treatment", text: "Egyptian Fertility and Sterility Society, May 25–27" },
      {
        title: "Modern Techniques and Ethics in Women’s and Fetal Health",
        text: "First annual conference, Obstetrics and Gynecology Department, Al-\u2060Azhar University, May 13–14",
      },
    ],
  },
  {
    year: 1998,
    events: [
      {
        title: "What’s New in Infertility Treatment",
        text: "Egyptian Fertility and Sterility Society, September 24–25",
      },
    ],
  },
];

export default function Conferences() {
  return (
    <section
      id="conferences"
      className="scroll-mt-16 overflow-clip bg-white px-5 py-18 min-[810px]:scroll-mt-18 min-[810px]:px-8 min-[810px]:py-24 min-[1200px]:px-10 min-[1200px]:py-30"
    >
      <div className="mx-auto flex max-w-300 flex-col gap-10 min-[810px]:gap-16">
        <div className="flex flex-col gap-7 min-[810px]:gap-10 min-[1200px]:flex-row min-[1200px]:items-end min-[1200px]:gap-16">
          <div className="flex flex-col gap-7 min-[1200px]:w-100 min-[1200px]:shrink-0">
            <HallBackground />
            <WordHeading text="Fourteen conferences, 1998 to 2018" className="text-balance text-ink" />
            <p className="type-body text-pretty text-muted">
              On infertility, women’s health, alternatives to hysterectomy, anesthesia and intensive care.
            </p>
          </div>

          <motion.figure
            className={`flex min-w-0 flex-col gap-3 min-[1200px]:flex-1 ${REDUCE}`}
            {...fadeUp({ amount: 0.1 })}
          >
            <div className="relative h-57.5 overflow-clip rounded-xl bg-petrol-tint min-[810px]:h-105">
              <motion.div className={`absolute inset-0 ${REDUCE}`} {...ZOOM_OUT}>
                <Image
                  src="/dr-hamdy-conference.jpg"
                  alt="Illustration of Prof. Hamdy Badawy speaking at a medical conference"
                  fill
                  sizes="(min-width: 1200px) 690px, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.figure>
        </div>

        <ul>
          {CONFERENCES.map(({ year, events }) => (
            <motion.li
              key={year}
              className={`line-top flex flex-col gap-3.5 py-6 min-[810px]:flex-row min-[810px]:gap-8 min-[810px]:py-7 min-[1200px]:gap-16 ${REDUCE}`}
              {...fadeUp({ y: 28 })}
            >
              <p className="type-degree-year text-petrol min-[810px]:w-35 min-[810px]:shrink-0 min-[1200px]:w-100">
                {year}
              </p>
              <ul className="flex min-w-0 flex-col gap-5 min-[810px]:flex-1">
                {events.map((event) => (
                  <li key={event.title + event.text} className="flex flex-col gap-1">
                    <h3 className="type-item-title text-pretty text-ink">{event.title}</h3>
                    <p className="type-body text-pretty text-muted">{event.text}</p>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
