import { Fragment } from "react";
import * as motion from "motion/react-client";
import { EASE, REDUCE } from "@/lib/animations";

type AnimatedWordsProps = {
  text: string;
  y: number;
  duration: number;
  delay: number;
  stagger: number; // الفرق بين كل كلمة واللي بعدها
};

// الكلام كلمة كلمة. الحركة بتبدأ لما العنوان اللي حواليه يبقى "shown"
export function AnimatedWords({ text, y, duration, delay, stagger }: AnimatedWordsProps) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <motion.span
        className={`inline-block ${REDUCE}`}
        variants={{ hidden: { opacity: 0, y }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration, delay: delay + i * stagger, ease: EASE }}
      >
        {word}
      </motion.span>{" "}
    </Fragment>
  ));
}

type WordHeadingProps = {
  text: string;
  className?: string;
};

// عنوان السكشن (h2)
export function WordHeading({ text, className = "text-ink" }: WordHeadingProps) {
  return (
    <motion.h2
      className={`type-heading ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
    >
      <AnimatedWords text={text} y={26} duration={0.7} delay={0.05} stagger={0.06} />
    </motion.h2>
  );
}
