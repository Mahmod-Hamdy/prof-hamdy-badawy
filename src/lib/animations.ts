// نفس منحنى الحركة اللي في Framer: بداية سريعة ونهاية هادية
export const EASE = [0.22, 0.8, 0.3, 1] as const;

// اللي مقلل الحركة في جهازه يشوف ظهور بس، من غير تحريك
export const REDUCE = "motion-reduce:transform-none!";

type FadeUpOptions = {
  y?: number;
  duration?: number;
  delay?: number;
  amount?: number; // قد إيه من العنصر لازم يبان عشان الحركة تبدأ
};

// ظهور من تحت لفوق أول ما العنصر يبان في الشاشة، مرة واحدة
export function fadeUp({ y = 24, duration = 0.7, delay = 0, amount = 0.2 }: FadeUpOptions = {}) {
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration, delay, ease: EASE },
  };
}

// نفس الظهور، بس أول ما الصفحة تفتح
export function fadeUpOnLoad(delay: number) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  };
}

// الصور: بتبدأ مكبّرة وترجع لحجمها
export const ZOOM_OUT = {
  initial: { opacity: 0, scale: 1.12 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 1.6, ease: EASE },
};
