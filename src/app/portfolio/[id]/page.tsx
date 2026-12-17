import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { StatusBadge } from '@/components/portfolio/ProjectCard';
import { PillList } from '@/components/common/Pill';
import styles from './page.module.css';

interface Props {
  params: Promise<{ id: string }>;
}

function findProject(id: string) {
  return projects.find(p => p.id === id && p.details);
}

export function generateStaticParams() {
  return projects.filter(p => p.details).map(p => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const project = findProject(id);
  return {
    title: project ? `${project.title} — Silje Melling Strandkleiv` : 'Project not found',
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = findProject(id);
  if (!project || !project.details) notFound();

  const { tagline, timeline, role, overview, sections, tools, skills } = project.details;

  return (
    <main className={styles.page}>
      <Link href="/portfolio" className={styles.back}>
        ← All projects
      </Link>

      <header className={styles.header}>
        <p className={styles.label}>Project</p>
        <h1 className={styles.heading}>{project.title}</h1>
        <div className={styles.headingAccent} />
        {tagline && <p className={styles.tagline}>{tagline}</p>}

        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt>Status</dt>
            <dd><StatusBadge status={project.status} /></dd>
          </div>
          {timeline && (
            <div className={styles.metaItem}>
              <dt>Timeline</dt>
              <dd>{timeline}</dd>
            </div>
          )}
          {role && (
            <div className={styles.metaItem}>
              <dt>Role</dt>
              <dd>{role}</dd>
            </div>
          )}
        </dl>
      </header>

      <div className={styles.layout}>
        <article className={styles.content}>
          {overview.map(paragraph => (
            <p key={paragraph} className={styles.overview}>{paragraph}</p>
          ))}

          {sections.map(section => (
            <section key={section.heading} className={styles.section}>
              <h2 className={styles.sectionHeading}>{section.heading}</h2>
              <ul className={styles.list}>
                {section.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}
        </article>

        <aside className={styles.sidebar}>
          <div className={styles.box}>
            <h2 className={styles.boxHeading}>Tools</h2>
            <PillList labels={tools} variant="tool" />
          </div>
          <div className={styles.box}>
            <h2 className={styles.boxHeading}>Skills</h2>
            <PillList labels={skills} variant="skill" />
          </div>
        </aside>
      </div>
    </main>
  );
}
