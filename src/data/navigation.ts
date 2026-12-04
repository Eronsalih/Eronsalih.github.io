export interface NavItem {
  label: string
  path: string
  /** Browser tab / SEO title for the page. */
  title: string
}

export const navItems: NavItem[] = [
  { label: 'Home', path: '/', title: 'Eron Salihu | Software Developer, DevOps & Cloud Engineer' },
  { label: 'About', path: '/about', title: 'About | Eron Salihu' },
  { label: 'Skills', path: '/skills', title: 'Skills | Eron Salihu' },
  { label: 'Projects', path: '/projects', title: 'Projects | Eron Salihu' },
  { label: 'DevOps', path: '/devops', title: 'DevOps | Eron Salihu' },
  { label: 'Education', path: '/education', title: 'Education & Certifications | Eron Salihu' },
  { label: 'Contact', path: '/contact', title: 'Contact | Eron Salihu' },
]
