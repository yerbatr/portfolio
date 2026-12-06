import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const sections = [
  ['home', 'navigation.home'],
  ['about', 'navigation.about'],
  ['education', 'navigation.education'],
  ['experience', 'navigation.experience'],
  ['skills', 'navigation.skills'],
  ['projects', 'navigation.projects'],
  ['achievements', 'navigation.achievements'],
  ['beyond-coding', 'navigation.beyondCoding'],
  ['contact', 'navigation.contact'],
] as const;

type SectionId = (typeof sections)[number][0];
const sectionIds = sections.map(([id]) => id) as SectionId[];

function getHashSection(): SectionId {
  const hash = window.location.hash.slice(1);
  return sectionIds.includes(hash as SectionId) ? (hash as SectionId) : 'home';
}

export function SectionNavigation() {
  const { t } = useTranslation();
  const navigationRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<SectionId>(getHashSection);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const targetId = getHashSection();
    let hashFrame = 0;
    if (window.location.hash) {
      hashFrame = requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ block: 'start' }));
    }

    const syncHash = () => setActiveSection(getHashSection());
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);

    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length === 0) return;

      const activationPoint = window.innerHeight * 0.28;
      const closest = visible.reduce((best, entry) =>
        Math.abs(entry.boundingClientRect.top - activationPoint) < Math.abs(best.boundingClientRect.top - activationPoint)
          ? entry
          : best,
      );
      const nextSection = closest.target.id as SectionId;
      setActiveSection(nextSection);

      const hash = `#${nextSection}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}${hash}`);
      }

      navigationRef.current
        ?.querySelector<HTMLAnchorElement>(`a[href="${hash}"]`)
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, { rootMargin: '-18% 0px -62% 0px', threshold: 0 });

    nodes.forEach((node) => observer?.observe(node));

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
      });
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      cancelAnimationFrame(hashFrame);
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="scroll-progress">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <nav ref={navigationRef} aria-label={t('common.primaryNavigation')} className="section-navigation">
        <ul className="section-tabs mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {sections.map(([id, labelKey]) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={activeSection === id ? 'location' : undefined}
                data-active={activeSection === id}
                onClick={() => setActiveSection(id)}
                className="section-tab block rounded px-3 py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-200"
              >
                {t(labelKey)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
