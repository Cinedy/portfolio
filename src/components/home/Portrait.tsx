import styles from "./portrait.module.css"
import Image from 'next/image'

export default function Portrait() {
    return (
      <div className={styles.container}>
        <Image
            src="/Headshot.jpg"
            width={413}
            height={510}
            alt="Portrait of Silje Melling Strandkleiv"
            sizes="(max-width: 768px) 260px, 380px"
            priority
        />
        <div className={styles.gradient}></div>
      </div>
    );
  }