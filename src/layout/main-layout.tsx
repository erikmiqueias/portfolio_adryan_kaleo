import { useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Navbar from "./navbar";
import SectionSpy from "@/components/section-spy";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import GallerySection from "@/components/gallery-section";
import FormSection from "@/components/form-section";
import Footer from "./footer";

export function MainLayout() {
  const [activeLink, setActiveLink] = useState<string>("hero");
  const [hidden, setHidden] = useState(false);
  const isClickingNav = useRef(false);
  const clickTimeout = useRef<number | null>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (isClickingNav.current) return;

    if (latest < 100) {
      setActiveLink("hero");
    }

    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const handleSectionEnter = (id: string) => {
    if (isClickingNav.current) return;
    setActiveLink(id);
  };

  const handleNavClick = (id: string) => {
    isClickingNav.current = true;
    setActiveLink(id);
    setHidden(false);

    if (clickTimeout.current) clearTimeout(clickTimeout.current);
    clickTimeout.current = setTimeout(() => {
      isClickingNav.current = false;
    }, 900);
  };

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="bg-accent-foreground/80 sticky top-0 z-50 gap-2 p-3 shadow-xl shadow-black/30 backdrop-blur-lg lg:p-5"
      >
        <Navbar activeLink={activeLink} setActiveLink={handleNavClick} />
      </motion.header>

      <main className="w-full">
        {/* Passe handleSectionEnter (e NÃO setActiveLink) para todos os SectionSpy */}
        <SectionSpy id="hero" onEnter={handleSectionEnter}>
          <HeroSection />
        </SectionSpy>

        <SectionSpy id="about" onEnter={handleSectionEnter}>
          <AboutSection />
        </SectionSpy>

        <SectionSpy id="gallery" onEnter={handleSectionEnter}>
          <GallerySection />
        </SectionSpy>

        <SectionSpy id="contact" onEnter={handleSectionEnter}>
          <FormSection />
        </SectionSpy>
      </main>

      <Footer />
    </>
  );
}
