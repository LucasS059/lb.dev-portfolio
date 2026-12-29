const icons = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons'

type Technology = { name: string; icon: string; inverted?: boolean }

const work: Technology[] = [
  { name: 'TypeScript', icon: `${icons}/typescript/typescript-original.svg` },
  { name: 'JavaScript', icon: `${icons}/javascript/javascript-original.svg` },
  { name: 'React', icon: `${icons}/react/react-original.svg` },
  { name: 'Next.js', icon: `${icons}/nextjs/nextjs-original.svg`, inverted: true },
  { name: 'Node.js', icon: `${icons}/nodejs/nodejs-original.svg` },
  { name: 'PostgreSQL', icon: `${icons}/postgresql/postgresql-original.svg` },
  { name: 'C#', icon: `${icons}/csharp/csharp-original.svg` },
  { name: '.NET', icon: `${icons}/dotnetcore/dotnetcore-original.svg` },
  { name: 'PHP', icon: `${icons}/php/php-original.svg` },
  { name: 'Docker', icon: `${icons}/docker/docker-original.svg` },
  { name: 'AWS', icon: `${icons}/amazonwebservices/amazonwebservices-original-wordmark.svg`, inverted: true },
  { name: 'Linux', icon: `${icons}/linux/linux-original.svg` },
  { name: 'GitHub Actions', icon: `${icons}/githubactions/githubactions-original.svg` },
  { name: 'Git', icon: `${icons}/git/git-original.svg` },
]

const studies: Technology[] = [
  { name: 'React Native', icon: `${icons}/react/react-original.svg` },
  { name: 'MySQL', icon: `${icons}/mysql/mysql-original.svg` },
  { name: 'MongoDB', icon: `${icons}/mongodb/mongodb-original.svg` },
  { name: 'Flutter', icon: `${icons}/flutter/flutter-original.svg` },
]

export const technologyGroups = [
  { name: 'No Trimo OS e no estágio', technologies: work },
  { name: 'Na faculdade e em projetos pessoais', technologies: studies },
]

type ProjectFilter = { name: string; uses?: string[] }

export const projectFilters: ProjectFilter[] = [
  { name: 'Tudo' },
  {
    name: 'Trimo OS',
    uses: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Linux', 'GitHub Actions', 'Git'],
  },
  {
    name: 'Confere',
    uses: ['TypeScript', 'React Native', 'PostgreSQL', 'Git'],
  },
  {
    name: 'FitMind',
    uses: ['JavaScript', 'React Native', 'PostgreSQL', 'Git'],
  },
  {
    name: 'Metrô',
    uses: ['Flutter', 'Node.js', 'MySQL'],
  },
  {
    name: 'Wassamara',
    uses: ['JavaScript', 'Node.js', 'PostgreSQL', 'C#', '.NET', 'PHP', 'Docker', 'AWS', 'Linux', 'GitHub Actions', 'Git'],
  },
]
