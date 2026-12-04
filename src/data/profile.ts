// Single source of truth for personal information. Private details
// (phone number, street address) are intentionally NOT here until approved.
export const profile = {
  name: 'Eron Salihu',
  title: 'Software Developer | DevOps & Cloud Engineer',
  email: 'eronsalihu19@gmail.com',
  location: 'Kosovo',
  github: 'https://github.com/Eronsalih',
  linkedin: 'https://www.linkedin.com/in/eron-salihu-0287bb229/',
  // Served from /public. The image is optional; the UI falls back to initials.
  photo: 'assets/eron-profile.webp',
  intro:
    'I build full-stack applications and the delivery pipelines around them: responsive React interfaces, FastAPI services with PostgreSQL, packaged with Docker and shipped to the cloud through automated GitHub Actions workflows.',
  languages: [
    { name: 'Albanian', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
    { name: 'German', level: 'Beginner' },
  ],
} as const
