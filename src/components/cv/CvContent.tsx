import CvBox from "./CvBox";
import TimelineEntry from "./TimelineEntry";
import { PillList } from "@/components/common/Pill";
import styles from "./cvcontent.module.css";

const experience = [
  { year: "2025–present", role: "Advisor in Innovation, Technology and Development", company: "Haraldsplass Diakonale Sykehus" },
  { year: "2022–2024", role: "Key Account Manager", company: "World Kinect" },
  { year: "2020–2022", role: "Purchaser", company: "Pipelife" },
  { year: "2019", role: "Internship", company: "Norsk Hydro" },
  { year: "2017–2019", role: "German and Social Science Teacher", company: "Sunndal High School" },
];

const education = [
  { year: "2024–2025", role: "Bachelor of IT and Digitalization" },
  { year: "2018–2020", role: "Master of Science in Logistics" },
  { year: "2017–2018", role: "Subjects in Logistics" },
  { year: "2016–2017", role: "German Language Course" },
  { year: "2013–2016", role: "Bachelor of Arts in European Studies" },
];

const skills = [
  "AI strategy",
  "Digitalization",
  "Purchasing & sales",
  "Relationship building",
  "Negotiations",
  "Norwegian",
  "English",
  "German",
];

const tools = ["Python", "JavaScript", "Next.js", "HTML & CSS", "Microsoft M365", "Microsoft Copilot"];

/** The CV boxes, shown both on the home page and on /cv. */
export default function CvContent() {
  return (
    <div className={styles.content}>
      <CvBox title="Experience">
        {experience.map((entry, i) => (
          <TimelineEntry key={entry.year} {...entry} isLast={i === experience.length - 1} />
        ))}
      </CvBox>
      <CvBox title="Education">
        {education.map((entry, i) => (
          <TimelineEntry key={entry.year} {...entry} isLast={i === education.length - 1} />
        ))}
      </CvBox>
      <CvBox title="Introduction">
        <p className={styles.intro}>
          I am passionate about using AI and technology to address real challenges and create meaningful impact.
          With a background spanning logistics, sales, and education, I bring a broad perspective to digitalization
          and innovation initiatives.
        </p>
        <p className={styles.introSub}>Open to a chat over coffee and a cinnamon bun.</p>
      </CvBox>
      <CvBox title="Skills">
        <PillList labels={skills} variant="skill" />
      </CvBox>
      <CvBox title="Tools">
        <PillList labels={tools} variant="tool" />
      </CvBox>
    </div>
  );
}
