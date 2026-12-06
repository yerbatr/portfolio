const iconFiles: Record<string, string> = {
  Python: 'python', Java: 'openjdk', FastAPI: 'fastapi', PostgreSQL: 'postgresql',
  Linux: 'linux', Docker: 'docker', 'Docker Compose': 'docker', Git: 'git', GitHub: 'github',
  GitLab: 'gitlab', 'GitLab CI/CD': 'gitlab', LinkedIn: 'linkedin', Ansible: 'ansible', Nomad: 'nomad',
  Consul: 'consul', Vault: 'vault', Traefik: 'traefikproxy', Nginx: 'nginx',
  Pandas: 'pandas', NumPy: 'numpy', 'Scikit-learn': 'scikitlearn', Jupyter: 'jupyter',
  React: 'react', TypeScript: 'typescript', Vite: 'vite', 'Tailwind CSS': 'tailwindcss', Vitest: 'vitest',
  Angular: 'angular', Django: 'django',
};

export function TechnologyMark({ name }: { name: string }) {
  const icon = iconFiles[name];
  return icon ? <img className="technology-mark" src={`/tech-icons/${icon}.svg`} aria-hidden="true" alt="" loading="lazy" /> : null;
}
