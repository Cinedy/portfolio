'use client'
import styles from "./menu.module.css";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const links = [
    { id: 'home', label: 'Home' },
    { id: 'cv', label: 'CV' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact Info' },
] as const;
type Section = typeof links[number]['id'];
const sections: readonly Section[] = links.map(link => link.id);

function pathnameToSection(pathname: string): Section | null {
    if (pathname === '/portfolio' || pathname.startsWith('/portfolio/')) return 'portfolio';
    if (pathname === '/cv') return 'cv';
    return null;
}

export default function Menu() {
    const pathname = usePathname();
    const [activeSection, setActiveSection] = useState<Section>('home');

    const staticActive = pathnameToSection(pathname);

    useEffect(() => {
        if (staticActive) return;

        const observers: IntersectionObserver[] = [];

        sections.forEach(id => {
            const element = document.getElementById(id);
            if (!element) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveSection(id);
                    }
                },
                { rootMargin: '-40% 0px -55% 0px' }
            );
            observer.observe(element);
            observers.push(observer);
        });

        return () => observers.forEach(o => o.disconnect());
    }, [staticActive]);

    const active = staticActive ?? activeSection;
    const prefix = pathname === '/' ? '' : '/';

    return (
      <nav className={styles.container} aria-label="Main">
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`${prefix}#${id}`}
            className={`${styles.menuButton} ${active === id ? styles.active : ''}`}
            aria-current={active === id ? 'location' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    );
}
