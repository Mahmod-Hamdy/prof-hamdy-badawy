import * as motion from "motion/react-client";
import { EASE, REDUCE } from "@/lib/animations";

type TimelineBarProps = {
  center: string; // مكان نص الشريط على خط السنين
  width: string;
  duration: number;
  ongoing?: boolean; // لسه شغال: آخر الشريط بيختفي بالتدريج
};

// شريط بيكبر من تاريخ البداية أول ما يبان في الشاشة
export default function TimelineBar({ center, width, duration, ongoing = false }: TimelineBarProps) {
  return (
    <motion.div
      className="absolute top-1/2 h-5 -translate-1/2"
      style={{ left: center, width }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      <motion.div
        className={`size-full origin-left rounded-sm bg-petrol ${REDUCE} ${
          ongoing ? "mask-[linear-gradient(90deg,#000_70%,rgba(0,0,0,0.15)_100%)]" : ""
        }`}
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
        transition={{ duration, delay: 0.15, ease: EASE }}
      />
    </motion.div>
  );
}
