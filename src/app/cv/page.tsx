import CvContent from "@/components/cv/CvContent";
import styles from "./page.module.css";

export const metadata = {
  title: 'CV — Silje Melling Strandkleiv',
};

export default function Cv() {
  return (
    <main className={styles.container}>
      <CvContent />
    </main>
  );
}
