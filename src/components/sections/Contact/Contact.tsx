import * as motion from "motion/react-client";
import { WordHeading } from "@/components/ui/word-heading";
import { REDUCE, fadeUp } from "@/lib/animations";
import AppointmentForm from "./AppointmentForm";
import MonthBackground from "./MonthBackground";

// اللي بين [ ] لسه مستني البيانات الحقيقية، ومكتوب كده في التصميم
const DETAILS = [
  { label: "Hospital", text: "Nouakchott hospital, Mauritania" },
  { label: "Phone", text: "+222 46 36 81 89" },
  { label: "Address", text: "In Egypt , New Damietta City - El markazia Str" },
  { label: "Hours", text: "from 5 PM to 9 PM" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-clip bg-petrol px-5 py-18 min-[810px]:scroll-mt-18 min-[810px]:px-8 min-[810px]:py-24 min-[1200px]:px-10 min-[1200px]:py-30"
    >
      <MonthBackground />
      <div className="relative z-1 mx-auto flex max-w-300 flex-col gap-10 min-[810px]:gap-14 min-[1200px]:flex-row min-[1200px]:items-start min-[1200px]:gap-20">
        <div className="flex min-w-0 flex-col gap-12 min-[1200px]:flex-1">
          <div className="flex flex-col gap-5">
            <WordHeading text="Request an appointment" className="text-white" />
            <p className="type-lead text-pretty text-mist">
              Leave your name and number, and the time that suits you best.
            </p>
          </div>

          <dl>
            {DETAILS.map((detail, i) => (
              <motion.div
                key={detail.label}
                className={`line-top type-label flex gap-6 py-4.5 [--line-top-color:var(--color-petrol-line)] ${REDUCE}`}
                {...fadeUp({ y: 16, duration: 0.6, delay: i * 0.08 })}
              >
                <dt className="w-24 shrink-0 text-mist">{detail.label}</dt>
                <dd className="min-w-0 flex-1 text-white">{detail.text}</dd>
              </motion.div>
            ))}
          </dl>

          <p className="type-body text-mist">In an emergency, go straight to the nearest hospital.</p>
        </div>

        <AppointmentForm />
      </div>
    </section>
  );
}
