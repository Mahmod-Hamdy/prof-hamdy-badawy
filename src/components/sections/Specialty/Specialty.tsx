import * as motion from "motion/react-client";
import { WordHeading } from "@/components/ui/word-heading";
import { REDUCE, fadeUp } from "@/lib/animations";
import ScanBackground from "./ScanBackground";

const FIELDS = [
  {
    title: "Obstetrics and gynecology",
    text: "Master’s (1989) and doctorate (2006), Faculty of Medicine, Al-\u2060Azhar University",
  },
  {
    title: "Infertility",
    text: "Part of both degrees, with four conferences of the Egyptian Fertility and Sterility Society",
  },
  {
    title: "Ultrasound in obstetrics and gynecology",
    text: "Course by the Egyptian Fertility Society with the Damietta Medical Syndicate, 2001",
  },
  {
    title: "Diagnostic and operative endoscopy",
    text: "Course at the Faculty of Medicine, Zagazig University, January 2001",
  },
  {
    title: "Early detection of cancer in women",
    text: "Course at the Faculty of Medicine, Ain Shams University, January 2001",
  },
];

export default function Specialty() {
  return (
    <section
      id="specialty"
      className="scroll-mt-16 overflow-clip bg-petrol-tint px-5 py-18 min-[810px]:scroll-mt-18 min-[810px]:px-8 min-[810px]:py-24 min-[1200px]:px-10 min-[1200px]:py-30"
    >
      <div className="mx-auto flex max-w-300 flex-col gap-10 min-[810px]:gap-12 min-[1200px]:flex-row min-[1200px]:items-start min-[1200px]:gap-10">
        {/* العنوان والرسمة بيفضلوا ثابتين وإنت بتنزل، على الشاشات الكبيرة بس */}
        <div className="flex flex-col gap-12 min-[1200px]:sticky min-[1200px]:top-28 min-[1200px]:w-125 min-[1200px]:shrink-0">
          <WordHeading text="His specialty, and the training behind it" />
          <ScanBackground />
        </div>

        <ul className="min-w-0 min-[1200px]:flex-1">
          {FIELDS.map((field, i) => (
            <motion.li
              key={field.title}
              className={`flex flex-col gap-2 pb-7 not-first:line-top not-first:pt-7 [--line-top-color:rgb(14_59_67/0.2)] ${REDUCE}`}
              {...fadeUp({ delay: i * 0.07 })}
            >
              <h3 className="type-item-title text-ink">{field.title}</h3>
              <p className="type-body text-pretty text-muted">{field.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
