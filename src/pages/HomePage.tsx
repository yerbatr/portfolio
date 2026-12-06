import { useTranslation } from 'react-i18next';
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
      <div className="relative z-10 mx-auto flex min-h-[32rem] max-w-5xl items-center justify-center py-10 text-center">
        <div className="relative z-10 max-w-3xl">
          <p className="font-mono text-sm text-neutral-400">{t('home.eyebrow')}</p>
          <h1 id="hero-heading" className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-5xl xl:text-6xl">{portfolioData.identity.name}</h1>
          <p className="mt-2 min-h-[1.15em] font-mono text-xl text-neutral-300 sm:text-2xl"><TypewriterText text={siteCopy.tagline} /></p>
          <p className="mt-6 text-lg text-neutral-200 sm:text-xl">{t(portfolioData.identity.roleKey)}</p>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-neutral-400">{t(portfolioData.identity.introductionKey)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#projects" className="rounded bg-accent px-4 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2">{t('common.viewProjects')}</a>
            <a href="#contact" className="rounded border border-accent/50 px-4 py-2.5 text-sm text-accent transition-colors hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2">{t('common.contact')}</a>
          </div>
        </div>
      </div>
    </section>
    <InteractiveTerminal />
  </div>;
}
