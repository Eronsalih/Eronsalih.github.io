import { useState } from 'react'
import { profile } from '@/data/profile'

/** Shows the profile photo; falls back to initials if the file is missing. */
export function ProfilePhoto({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false)
  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')

  return (
    <div
      className={`border-border bg-accent-soft shadow-lift overflow-hidden rounded-3xl border ${className}`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={profile.name}
          className="text-accent flex size-full items-center justify-center font-mono text-5xl font-semibold"
        >
          {initials}
        </div>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}${profile.photo}`}
          alt={profile.name}
          width={800}
          height={800}
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
