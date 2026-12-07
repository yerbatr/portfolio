export const portfolioData = {
  identity: {
    name: 'Yerbatyr Nursultan',
    roleKey: 'home.role',
    introductionKey: 'home.introduction',
    university: 'Kazakh-British Technical University (KBTU)',
    studyPeriod: '2024–2028',
    previousSchool: 'Ziyatker Specialized School-Lyceum, Atyrau',
    email: 'erbatyrnursultan@gmail.com',
    universityEmail: 'y_nursultan@kbtu.kz',
  },
  experience: [
    {
      organization: 'MIA EDUCATION',
      positionKey: 'experience.items.teacher.position',
      periodKey: 'experience.items.teacher.period',
    },
    {
      organization: 'JUZ40 EDTECH',
      positionKey: 'experience.items.curator.position',
      periodKey: 'experience.items.curator.period',
    },
  ],
  skillGroups: [
    { titleKey: 'skills.groups.programming', items: ['Python', 'SQL', 'Bash', 'Java'] },
    { titleKey: 'skills.groups.backend', items: ['FastAPI', 'PostgreSQL'] },
    { titleKey: 'skills.groups.devops', items: ['Linux', 'Docker', 'Docker Compose', 'GitLab CI/CD'] },
    { titleKey: 'skills.groups.infrastructure', items: ['Ansible', 'Nomad', 'Consul', 'Vault'] },
    { titleKey: 'skills.groups.networking', items: ['Traefik', 'Nginx'] },
    { titleKey: 'skills.groups.data', items: ['Pandas', 'NumPy', 'Scikit-learn'] },
    { titleKey: 'skills.groups.tools', items: ['Git', 'GitHub', 'GitLab', 'Jupyter'] },
  ],
  projects: [
    {
      id: 'room-checker',
      name: 'Smart Campus Room Availability Checker',
      descriptionKey: 'projects.items.roomChecker.description',
      contextKey: 'projects.projectContext',
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
      repository: 'https://github.com/yerbatr/room-availability-checker',
    },
    {
      id: 'postgresql-blue-green-api',
      name: 'PostgreSQL API with blue-green deployment',
      descriptionKey: 'projects.items.blueGreenApi.description',
      contextKey: 'projects.courseworkContext',
      technologies: ['FastAPI', 'PostgreSQL', 'Docker Compose', 'GitLab CI/CD'],
      repository: 'https://gitlab.com/yerbatr/devops-assignments/-/tree/main/assignment-3',
    },
  ],
  contactLinks: [
    { labelKey: 'contact.links.github', href: 'https://github.com/yerbatr' },
    { labelKey: 'contact.links.gitlab', href: 'https://gitlab.com/yerbatr' },
    {
      labelKey: 'contact.links.linkedin',
      href: 'https://www.linkedin.com/in/yerbatyr-nursultan-5995b0326/',
    },
  ],
  interests: [
    { key: 'travel', labelKey: 'beyondCoding.interests.travel' },
    { key: 'drawing', labelKey: 'beyondCoding.interests.drawing' },
    { key: 'music', labelKey: 'beyondCoding.interests.music' },
    { key: 'cultures', labelKey: 'beyondCoding.interests.cultures' },
    { key: 'football', labelKey: 'beyondCoding.interests.liverpool' },
  ],
} as const;
