import Image from "next/image";
import * as motion from "motion/react-client";
import { REDUCE, ZOOM_OUT } from "@/lib/animations";

// صورة بعرض الصفحة بين الـ Career والـ Specialty
// الارتفاع بيكبر مع العرض بنفس نسبة Framer، عشان الصورة متتقصش على الشاشات الواسعة
export default function CaseDiscussion() {
  return (
    <div className="relative aspect-810/440 min-h-75 w-full overflow-clip bg-petrol-tint min-[1200px]:aspect-2/1">
      <motion.div className={`absolute inset-0 ${REDUCE}`} {...ZOOM_OUT}>
        <Image
          src="/dr-hamdy-team.jpg"
          alt="Prof. Hamdy Badawy going through scans with four younger doctors around a table"
          fill
          sizes="max(100vw, 540px)"
          className="object-cover object-[center_45%]"
        />
      </motion.div>
    </div>
  );
}
