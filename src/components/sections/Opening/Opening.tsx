import Image from "next/image";
import * as motion from "motion/react-client";
import { AnimatedWords } from "@/components/ui/word-heading";
import { Button } from "@/components/ui/button";
import { EASE, REDUCE, fadeUpOnLoad } from "@/lib/animations";
import TraceBackground from "./TraceBackground";

export default function Opening() {
  return (
    <section className="relative flex min-h-25 flex-col items-center justify-start overflow-clip bg-petrol pb-110 min-[810px]:min-h-195 min-[810px]:justify-end min-[810px]:pb-0 min-[1200px]:min-h-185">
      <TraceBackground />

      {/* الصورة: على الموبايل تحت الكلام، وعلى الأكبر في النص اليمين */}
      <motion.div
        className={`absolute right-0 bottom-0 h-110 w-full min-[810px]:top-0 min-[810px]:h-auto min-[810px]:w-[44%] ${REDUCE}`}
        initial={{ opacity: 0, x: 56 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <Image
          src="/dr-hamdy-portrait.jpg"
          alt="Prof. Hamdy Badawy in a white coat, standing in a hospital corridor under an Obstetrics and Gynecology Department sign"
          fill
          preload
          sizes="(min-width: 810px) max(44vw, 536px), 100vw"
          className="object-cover object-top"
        />
      </motion.div>

      <div className="relative z-1 w-full max-w-320 px-5 pt-10 pb-37.5 min-[810px]:px-8 min-[810px]:py-14 min-[1200px]:px-10 min-[1200px]:py-18">
        <div className="flex flex-col gap-6 min-[810px]:w-[52%] min-[810px]:gap-7 min-[1200px]:w-1/2">
          <div className="flex flex-col gap-4.5">
            <motion.h1 className="type-name text-white" initial="hidden" animate="shown">
              <AnimatedWords text="Prof. Hamdy Badawy" y={44} duration={0.8} delay={0.15} stagger={0.14} />
            </motion.h1>
            <motion.p
              lang="ar"
              className={`font-arabic text-[26px] leading-[1.4] font-normal text-coral ${REDUCE}`}
              {...fadeUpOnLoad(0.75)}
            >
              أ.د. حمدي بدوي
            </motion.p>
          </div>

          <motion.p className={`type-lead max-w-125 text-pretty text-white ${REDUCE}`} {...fadeUpOnLoad(0.95)}>
            Consultant in obstetrics, gynecology and infertility, working in hospitals in Egypt and
            Mauritania since 1985.
          </motion.p>

          <motion.div className={`flex flex-wrap items-center gap-3 ${REDUCE}`} {...fadeUpOnLoad(1.15)}>
            <Button href="/#contact" label="Request an appointment" />
            <Button href="/#career" label="See his career" variant="outline" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
