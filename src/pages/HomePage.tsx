import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { AsciiAccent } from '../components/AsciiAccent';
import { InteractiveTerminal } from '../components/InteractiveTerminal';
import { LetterGlitch } from '../components/LetterGlitch';
import { TypewriterText } from '../components/TypewriterText';
import { portfolioData } from '../data/portfolio';
import { siteCopy } from '../data/siteCopy';

export function HomePage() {
  const { t } = useTranslation();
  return <div>
    <section className="relative isolate overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-16">
      <LetterGlitch />
      <div className="relative z-10 grid items-center gap-6 sm:gap-8 lg:min-h-[32rem] lg:grid-cols-[minmax(0,1.08fr)_minmax(22rem,0.92fr)] lg:gap-4">
        <div className="relative z-10 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-400">{t('home.eyebrow')}</p>
          <h1 id="hero-heading" className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-5xl xl:text-6xl">{portfolioData.identity.name}</h1>
          <p className="mt-2 min-h-[1.15em] font-mono text-xl text-neutral-300 sm:text-2xl"><TypewriterText text={siteCopy.tagline} /></p>
          <p className="mt-6 text-lg text-neutral-200 sm:text-xl">{t(portfolioData.identity.roleKey)}</p>
          <p className="mt-3 max-w-2xl leading-7 text-neutral-400">{t(portfolioData.identity.introductionKey)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className="rounded bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{t('common.viewProjects')}</Link>
            <Link to="/contact" className="rounded border border-neutral-700 px-4 py-2.5 text-sm text-neutral-100 hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-200">{t('common.contact')}</Link>
          </div>
        </div>
        <AsciiAccent variant="hero" className="relative z-10 w-full lg:max-w-[36rem] lg:justify-self-end" />
      </div>
    </section>
    <InteractiveTerminal />
  </div>;
}
