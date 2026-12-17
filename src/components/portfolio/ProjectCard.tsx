import Link from 'next/link';
import { ProjectStatus, ProjectTag } from '@/data/projects';
import styles from './projectcard.module.css';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: ProjectTag[];
  status: ProjectStatus;
  /** When set, the whole card links here. */
  href?: string;
}

const statusClassMap: Record<ProjectStatus, string> = {
  'Live': styles.badgeLive,
  'In Progress': styles.badgeInProgress,
  'Coming Soon': styles.badgeComingSoon,
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`${styles.badge} ${statusClassMap[status]}`}>{status}</span>;
}

export function Pill({ label, variant }: ProjectTag) {
  return <span className={variant === 'tool' ? styles.pillTool : styles.pill}>{label}</span>;
}

export default function ProjectCard({ title, description, tags, status, href }: ProjectCardProps) {
  const card = (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.title}>{title}</h3>
        <StatusBadge status={status} />
      </div>
      <p className={styles.description}>{description}</p>
      <div className={styles.tags}>
        {tags.map(tag => (
          <Pill key={tag.label} {...tag} />
        ))}
      </div>
      {href && <span className={styles.readMore}>Read more →</span>}
    </article>
  );

  if (!href) return card;

  return (
    <Link href={href} className={styles.link}>
      {card}
    </Link>
  );
}
