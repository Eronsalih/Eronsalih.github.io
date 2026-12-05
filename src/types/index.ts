export type ProjectStatus = 'Implemented' | 'In development' | 'Planned'

export type SkillStatus = 'Practical Experience' | 'Foundational Knowledge' | 'Currently Learning'

/** Buckets used by the filter bar. "learning" is derived from status, not stored on a skill. */
export type SkillGroup = 'devops' | 'cloud' | 'development' | 'databases'

export type IconKey =
  | 'linux'
  | 'git'
  | 'github'
  | 'docker'
  | 'githubactions'
  | 'nginx'
  | 'kubernetes'
  | 'html5'
  | 'css'
  | 'javascript'
  | 'react'
  | 'tailwindcss'
  | 'python'
  | 'fastapi'
  | 'postgresql'
  | 'mongodb'
  | 'windows'
  | 'azure'
  | 'aws'
  | 'ghcr'
  | 'rest'
  | 'microservices'
  | 'awsdb'
  | 'browser'
  | 'code'
  | 'ssh'
  | 'build'
  | 'server'
  | 'health'
  | 'https'
  | 'check'
  | 'docs'

export interface SkillCategory {
  id: string
  label: string
  group: SkillGroup
}

export interface Skill {
  id: string
  name: string
  category: string // SkillCategory id
  icon: IconKey
  description: string
  status: SkillStatus
  /** Knowledge areas covered. This is a study catalogue, not a claim of production use. */
  topics: string[]
  /** Only what is backed by the CV. Empty when no practical use is claimed. */
  practicalExperience: string[]
  /** Shown prominently when the scope needs clarifying (e.g. local lab only). */
  scopeNote?: string
  relatedProjects: string[] // ids from src/data/projects.ts
}

export interface DiagramNode {
  id: string
  label: string
  icon: IconKey
  /** Responsibility of this component, shown when the node is selected. */
  detail: string
}

export interface DiagramStage {
  title: string
  nodes: DiagramNode[]
}

export interface ArchitectureDiagramData {
  title: string
  caption?: string
  status: ProjectStatus
  stages: DiagramStage[]
}

export interface Project {
  id: string
  name: string
  tagline: string
  status: ProjectStatus
  description: string
  /** "Problem addressed" when the CV states one, otherwise a neutral "Purpose". */
  context: { label: 'Problem addressed' | 'Purpose'; text: string }
  stack: string[]
  implemented: string[]
  inDevelopment: string[]
  roadmap: string[]
  devops: string[]
  /** Only technical challenges the owner has confirmed. Empty means the section is hidden. */
  challenges: string[]
  links: { repo?: string; demo?: string }
  screenshots: { src: string; alt: string }[]
  diagram: ArchitectureDiagramData
}

export interface EducationItem {
  id: string
  kind: 'education' | 'certification'
  title: string
  institution?: string
  location?: string
  year?: string
}

export interface LearningItem {
  id: string
  topic: string
  area: string
  status: 'Currently Learning'
  description: string
}

export interface DevOpsTopic {
  id: string
  title: string
  status: ProjectStatus
  summary: string
  points: string[]
}
