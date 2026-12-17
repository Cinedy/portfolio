import styles from "./page.module.css";
import HeroContent from "@/components/home/HeroContent";
import Portrait from "@/components/home/Portrait";
import ExpertiseSection from "@/components/home/ExpertiseSection";
import CvContent from "@/components/cv/CvContent";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import ContactSection from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <main>
      <section id="home" className={styles.hero}>
        <HeroContent />
        <Portrait />
      </section>
      <ExpertiseSection />

      <section id="cv" className={styles.cvSection}>
        <CvContent />
      </section>

      <PortfolioSection />

      <ContactSection />
    </main>
  );
}
