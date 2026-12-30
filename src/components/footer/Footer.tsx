import { SectionLink } from "@/components/ui/section-link";
import { SECTION_LINKS } from "@/lib/section-links";

const LINKS = [...SECTION_LINKS, { label: "Appointments", id: "contact" }];

export default function Footer() {
  return (
    <footer className="bg-petrol-deep px-5 pt-12 pb-8 min-[810px]:px-8 min-[810px]:pt-14 min-[810px]:pb-9 min-[1200px]:px-10 min-[1200px]:pt-16 min-[1200px]:pb-10">
      <div className="mx-auto flex max-w-300 flex-col gap-14">
        <div className="flex flex-col gap-8 min-[1200px]:flex-row min-[1200px]:gap-10">
          <div className="flex flex-1 flex-col gap-2">
            <p className="type-item-title text-white">Prof. Hamdy Badawy</p>
            <p lang="ar" className="font-arabic text-[16px] leading-normal font-normal text-coral">
               أ.د. حمدي بدوي
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-3.5 min-[810px]:gap-x-7 min-[1200px]:flex-nowrap min-[1200px]:self-start"
          >
            {LINKS.map((link) => (
              <SectionLink
                key={link.id}
                id={link.id}
                label={link.label}
                className="type-label whitespace-nowrap text-mist transition-colors duration-200 ease-soft hover:text-white"
              />
            ))}
          </nav>
        </div>
        <p className="type-small text-mist">
          © 2026 Prof. Hamdy Badawy
        </p>
      </div>
    </footer>
  );
}
