import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { RootLayout } from '@/layouts/RootLayout'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Education from '@/pages/Education'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'

// The heavier pages (icon set, diagrams, dialogs) load on demand to keep the first load small.
const Skills = lazy(() => import('@/pages/Skills'))
const Projects = lazy(() => import('@/pages/Projects'))
const DevOps = lazy(() => import('@/pages/DevOps'))

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="skills" element={<Skills />} />
        <Route path="projects" element={<Projects />} />
        <Route path="devops" element={<DevOps />} />
        <Route path="education" element={<Education />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
