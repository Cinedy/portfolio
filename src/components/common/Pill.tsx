import type { ProjectTag } from '@/data/projects';
import styles from './pill.module.css';

export function Pill({ label, variant }: ProjectTag) {
  return <span className={styles[variant]}>{label}</span>;
}

/** A wrapping row of pills, all of the same kind. */
export function PillList({ labels, variant }: { labels: string[]; variant: ProjectTag['variant'] }) {
  return (
    <div className={styles.pills}>
      {labels.map(label => (
        <Pill key={label} label={label} variant={variant} />
      ))}
    </div>
  );
}
