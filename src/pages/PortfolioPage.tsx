import { AboutPage } from './AboutPage';
import { AchievementsPage } from './AchievementsPage';
import { BeyondCodingPage } from './BeyondCodingPage';
import { ContactPage } from './ContactPage';
import { EducationPage } from './EducationPage';
import { ExperiencePage } from './ExperiencePage';
import { HomePage } from './HomePage';
import { ProjectsPage } from './ProjectsPage';
import { SkillsPage } from './SkillsPage';

const sections = [
  ['home', <HomePage key="home" />],
  ['about', <AboutPage key="about" />],
  ['education', <EducationPage key="education" />],
  ['experience', <ExperiencePage key="experience" />],
  ['skills', <SkillsPage key="skills" />],
  ['projects', <ProjectsPage key="projects" />],
  ['achievements', <AchievementsPage key="achievements" />],
  ['beyond-coding', <BeyondCodingPage key="beyond-coding" />],
  ['contact', <ContactPage key="contact" />],
] as const;

export function PortfolioPage() {
  return (
    <div>
      {sections.slice(0, 1).map(([id, content]) => (
        <section key={id} id={id} className="portfolio-section border-b border-neutral-800 last:border-b-0">
          {content}
        </section>
      ))}
      <div className="ambient-portfolio-content">
        <AmbientAsciiBackground />
        {sections.slice(1).map(([id, content]) => (
          <section key={id} id={id} className="portfolio-section border-b border-neutral-800 last:border-b-0">
            {content}
          </section>
        ))}
      </div>
    </div>
  );
}
import { AmbientAsciiBackground } from '../components/AmbientAsciiBackground';
