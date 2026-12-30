import Footer from "@/components/footer/Footer";
import NavBar from "@/components/navbar/NavBar";
import About from "@/components/sections/About/About";
import Career from "@/components/sections/Career/Career";
import CaseDiscussion from "@/components/sections/CaseDiscussion/CaseDiscussion";
import Conferences from "@/components/sections/Conferences/Conferences";
import Contact from "@/components/sections/Contact/Contact";
import Opening from "@/components/sections/Opening/Opening";
import Qualifications from "@/components/sections/Qualifications/Qualifications";
import Specialty from "@/components/sections/Specialty/Specialty";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Opening />
        <About />
        <Career />
        <CaseDiscussion />
        <Specialty />
        <Qualifications />
        <Conferences />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
