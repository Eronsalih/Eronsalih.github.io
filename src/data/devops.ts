import type { ArchitectureDiagramData, DevOpsTopic } from '@/types'

// This page presents the portfolio itself as a DevOps project.
// IMPORTANT: a status is "Implemented" only after that part has been built and verified.
// "Security considerations" stays "Planned" until `npm audit` runs in the pipeline.

export const localDiagram: ArchitectureDiagramData = {
  title: 'Local infrastructure (development and practice)',
  caption: 'Runs on my own machine for development, infrastructure practice and testing.',
  status: 'Implemented',
  stages: [
    {
      title: 'Application',
      nodes: [
        {
          id: 'app',
          label: 'React + TypeScript + Vite',
          icon: 'react',
          detail:
            'The portfolio source code. Vite provides the dev server and the production build.',
        },
      ],
    },
    {
      title: 'Build',
      nodes: [
        {
          id: 'build',
          label: 'Production build',
          icon: 'build',
          detail: 'npm run build compiles and optimises the app into static files in dist/.',
        },
      ],
    },
    {
      title: 'Image',
      nodes: [
        {
          id: 'image',
          label: 'Docker image',
          icon: 'docker',
          detail:
            'A multi-stage Dockerfile builds the app with Node, then copies dist/ into a small Nginx image.',
        },
      ],
    },
    {
      title: 'Runtime',
      nodes: [
        {
          id: 'nginx',
          label: 'Nginx container',
          icon: 'nginx',
          detail:
            'Serves the static files over HTTP and reports its health to Docker and Kubernetes.',
        },
      ],
    },
    {
      title: 'Orchestration',
      nodes: [
        {
          id: 'k8s',
          label: 'Local Kubernetes cluster',
          icon: 'kubernetes',
          detail:
            'A Deployment runs two replicas of the container; a Service gives them one stable address. Probes check health.',
        },
        {
          id: 'minikube',
          label: 'Minikube',
          icon: 'server',
          detail:
            'Creates the single-node Kubernetes cluster on my machine, so no paid cloud cluster is needed.',
        },
      ],
    },
    {
      title: 'Access',
      nodes: [
        {
          id: 'browser',
          label: 'Local browser',
          icon: 'browser',
          detail: 'Opens the site through the Service (NodePort or port-forward) on localhost.',
        },
      ],
    },
  ],
}

export const publicDiagram: ArchitectureDiagramData = {
  title: 'Public deployment (production)',
  caption: 'Production is static hosting only. GitHub Pages does not run Docker or Kubernetes.',
  status: 'Implemented',
  stages: [
    {
      title: 'Local',
      nodes: [
        {
          id: 'src',
          label: 'Local source code',
          icon: 'code',
          detail: 'Where I write and test changes before they are committed.',
        },
      ],
    },
    {
      title: 'Version control',
      nodes: [
        {
          id: 'git',
          label: 'Git',
          icon: 'git',
          detail: 'Records every change as a commit and supports branches and pull requests.',
        },
      ],
    },
    {
      title: 'Hosting of code',
      nodes: [
        {
          id: 'repo',
          label: 'Public GitHub repository',
          icon: 'github',
          detail: 'Stores the source and starts the workflows when changes are pushed.',
        },
      ],
    },
    {
      title: 'Continuous Integration',
      nodes: [
        {
          id: 'ci',
          label: 'GitHub Actions CI',
          icon: 'githubactions',
          detail: 'Runs on every push and pull request.',
        },
        {
          id: 'validation',
          label: 'Automated validation',
          icon: 'check',
          detail:
            'ESLint, TypeScript type checking, automated tests and a Docker image build check. A failure stops the pipeline.',
        },
      ],
    },
    {
      title: 'Build',
      nodes: [
        {
          id: 'prod-build',
          label: 'Production build',
          icon: 'build',
          detail: 'Produces the optimised static site (dist/) that will be published.',
        },
      ],
    },
    {
      title: 'Continuous Deployment',
      nodes: [
        {
          id: 'cd',
          label: 'GitHub Actions CD',
          icon: 'githubactions',
          detail: 'Publishes the build from the main branch, only after CI has succeeded.',
        },
      ],
    },
    {
      title: 'Hosting',
      nodes: [
        {
          id: 'pages',
          label: 'GitHub Pages',
          icon: 'github',
          detail: 'Serves the static files for free on a github.io address.',
        },
      ],
    },
    {
      title: 'Result',
      nodes: [
        {
          id: 'https',
          label: 'Public HTTPS website',
          icon: 'https',
          detail: 'Visitors reach the site over HTTPS at the github.io address.',
        },
      ],
    },
  ],
}

export const devopsTopics: DevOpsTopic[] = [
  {
    id: 'containerization',
    title: 'Containerization',
    status: 'Implemented',
    summary: 'A reproducible image of the portfolio.',
    points: [
      'Multi-stage Dockerfile: a Node stage builds the app, a lightweight Nginx stage serves it.',
      'Dependencies installed with npm ci for reproducible builds.',
      'Non-root runtime, a read-only filesystem, a health check and a .dockerignore to keep the image small.',
    ],
  },
  {
    id: 'orchestration',
    title: 'Local orchestration',
    status: 'Implemented',
    summary: 'Running the container the way a cluster would.',
    points: [
      'Docker Compose for a one-command local run.',
      'Minikube for a local Kubernetes cluster: namespace, Deployment with two replicas, Service, reached through a port-forward.',
      'Practice with scaling, rolling updates, rollbacks and self-healing.',
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD automation',
    status: 'Implemented',
    summary: 'Every change is validated before it is published.',
    points: [
      'Continuous Integration checks the code: lint, type check, tests, build.',
      'Continuous Deployment publishes the site, and only if CI passed.',
      'The two are separate workflows, so a failing check blocks production.',
    ],
  },
  {
    id: 'configuration',
    title: 'Infrastructure configuration',
    status: 'Implemented',
    summary: 'Infrastructure described as files in the repository.',
    points: [
      'nginx.conf, Dockerfile, compose.yaml and Kubernetes manifests live in Git.',
      'One container port is used consistently across Docker, Compose and Kubernetes.',
    ],
  },
  {
    id: 'health',
    title: 'Health monitoring',
    status: 'Implemented',
    summary: 'Kubernetes checks the application itself.',
    points: [
      'Liveness probe: restarts a container that stops responding.',
      'Readiness probe: sends traffic only to containers that are ready.',
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment strategy',
    status: 'Implemented',
    summary: 'Two environments with different jobs.',
    points: [
      'Docker and Kubernetes are for local development, practice and testing.',
      'GitHub Pages serves the static production build. It does not run containers.',
      'A push to main updates the public site automatically after validation.',
    ],
  },
  {
    id: 'security',
    title: 'Security considerations',
    status: 'Planned',
    summary: 'Nothing sensitive is stored or served.',
    points: [
      'No secrets in the repository; secret files are ignored by Git.',
      'Workflows use the minimum permissions they need.',
      'Dependencies reviewed with npm audit.',
    ],
  },
  {
    id: 'documentation',
    title: 'Engineering documentation',
    status: 'Implemented',
    summary: 'The repository explains itself.',
    points: [
      'A README covering setup, Docker, Kubernetes and deployment.',
      'A docs/ folder for architecture, Docker, Kubernetes and deployment details.',
    ],
  },
]
