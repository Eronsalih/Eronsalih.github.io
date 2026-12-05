import { Mail, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons'
import { Card } from '@/components/common/Card'
import { Container } from '@/components/common/Container'
import { PageHeader } from '@/components/common/PageHeader'
import { PageMeta } from '@/components/common/PageMeta'
import { profile } from '@/data/profile'

export default function Contact() {
  const link = 'font-medium text-accent hover:underline'
  return (
    <>
      <PageMeta
        title="Contact"
        description="Get in touch with Eron Salihu by email, GitHub or LinkedIn."
      />
      <PageHeader title="Contact" subtitle="The best way to reach me is by email." />
      <Container className="grid gap-4 py-12 sm:grid-cols-2">
        <Card className="flex items-start gap-4">
          <Mail className="text-accent mt-0.5 size-5" aria-hidden="true" />
          <div>
            <h2 className="font-semibold">Email</h2>
            <a className={link} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </Card>
        <Card className="flex items-start gap-4">
          <MapPin className="text-accent mt-0.5 size-5" aria-hidden="true" />
          <div>
            <h2 className="font-semibold">Location</h2>
            <p className="text-muted">{profile.location}</p>
          </div>
        </Card>
        <Card className="flex items-start gap-4">
          <GithubIcon className="text-accent mt-0.5 size-5" />
          <div>
            <h2 className="font-semibold">GitHub</h2>
            <a className={link} href={profile.github} target="_blank" rel="noopener noreferrer">
              github.com/Eronsalih
            </a>
          </div>
        </Card>
        <Card className="flex items-start gap-4">
          <LinkedinIcon className="text-accent mt-0.5 size-5" />
          <div>
            <h2 className="font-semibold">LinkedIn</h2>
            <a className={link} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/eron-salihu-0287bb229
            </a>
          </div>
        </Card>
      </Container>
    </>
  )
}
