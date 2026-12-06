import { useTranslation } from 'react-i18next';
import { AsciiAccent } from '../components/AsciiAccent';

export type PageTitleKey = 'page.aboutTitle' | 'page.educationTitle' | 'page.experienceTitle' | 'page.skillsTitle' | 'page.projectsTitle' | 'page.achievementsTitle' | 'page.beyondCodingTitle' | 'page.contactTitle' | 'page.notFoundTitle';

export function PageHeading({ titleKey }: { titleKey: PageTitleKey }) {
  const { t } = useTranslation();
  return (
    <h2 className="flex items-baseline gap-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
      <AsciiAccent variant="section" />
      <span>{t(titleKey)}</span>
    </h2>
  );
}
