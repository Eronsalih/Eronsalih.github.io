import { Suspense, useEffect, useRef } from 'react'
import { LazyMotion, MotionConfig, domAnimation, m } from 'motion/react'
import { Outlet, matchPath, useLocation } from 'react-router-dom'
import { Footer } from '@/components/navigation/Footer'
import { Navbar } from '@/components/navigation/Navbar'
import { navItems } from '@/data/navigation'

export function RootLayout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)

  // Keep the browser tab title (and screen-reader context) in step with the page.
  useEffect(() => {
    const item = navItems.find((n) => matchPath({ path: n.path, end: true }, pathname))
    document.title = item?.title ?? 'Page not found | Eron Salihu'
  }, [pathname])

  return (
    // LazyMotion loads only the small animation feature set; reducedMotion="user" honours the OS setting.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {/* The skip link focuses <main> directly: a "#main" href would clash with HashRouter. */}
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault()
            main.current?.focus()
          }}
          className="focus:bg-accent focus:text-on-accent sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2"
        >
          Skip to main content
        </a>
        <Navbar />
        <m.main
          id="main"
          ref={main}
          tabIndex={-1}
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="min-h-[60vh] outline-none"
        >
          <Suspense fallback={<p className="text-muted p-8">Loading…</p>}>
            <Outlet />
          </Suspense>
        </m.main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
