import type { Project } from '@/types'

// Content comes from the CV. Rules for editing:
//  - Never add a repo/demo URL or screenshot that does not exist; leave `links` and `screenshots` empty.
//  - Only add `challenges` the owner has confirmed.
//  - Keep implemented, in-development and roadmap items in their own lists.
export const projects: Project[] = [
  {
    id: 'tavora-pos',
    name: 'TAVORA POS',
    tagline: 'SaaS point-of-sale system for cafés, bars and restaurants.',
    status: 'In development',
    description:
      'A SaaS point-of-sale system for cafés, bars and restaurants, designed for venues in Kosovo and abroad. I am building it as my own product.',
    context: {
      label: 'Problem addressed',
      text: 'Hospitality venues need one place to manage tables, send orders to the kitchen and bar, and take payments.',
    },
    stack: [
      'React',
      'TanStack Start',
      'Tailwind CSS',
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'GHCR',
      'Azure',
    ],
    implemented: [
      'Table management',
      'Order flow: print to kitchen/bar, save draft, cancel',
      'Payments',
    ],
    inDevelopment: [
      'Containerized architecture with a Dockerfile per service and Docker Compose',
      'GitHub Actions workflow that builds and pushes images to GHCR and deploys to Azure',
    ],
    roadmap: [
      'Paddle subscription billing',
      'Multi-tenant super-admin panel for managing venue subscriptions',
      'Production launch on a custom domain',
    ],
    devops: [
      'In progress: one Dockerfile per service, orchestrated locally with Docker Compose.',
      'In progress: GitHub Actions workflow to build images, push them to GitHub Container Registry and deploy to Azure.',
    ],
    challenges: [],
    links: {},
    screenshots: [],
    diagram: {
      title: 'TAVORA POS delivery architecture',
      caption: 'Target delivery flow. The pipeline is being set up and is not yet in production.',
      status: 'In development',
      stages: [
        {
          title: 'Source',
          nodes: [
            {
              id: 'repo',
              label: 'GitHub repository',
              icon: 'github',
              detail: 'Holds the application code and the Dockerfile of each service.',
            },
          ],
        },
        {
          title: 'Automation',
          nodes: [
            {
              id: 'actions',
              label: 'GitHub Actions',
              icon: 'githubactions',
              detail: 'Builds a Docker image for each service when code is pushed.',
            },
          ],
        },
        {
          title: 'Registry',
          nodes: [
            {
              id: 'ghcr',
              label: 'GHCR',
              icon: 'ghcr',
              detail: 'Stores the built images so they can be deployed.',
            },
          ],
        },
        {
          title: 'Azure (planned)',
          nodes: [
            {
              id: 'web',
              label: 'Web application',
              icon: 'react',
              detail: 'The React and TanStack Start application, running as a container.',
            },
            {
              id: 'services',
              label: 'Other services',
              icon: 'docker',
              detail:
                'Each additional service runs in its own container, managed with Docker Compose.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'inspire-ink',
    name: 'Inspire-Ink',
    tagline: 'Full-stack web app delivered through an automated CI/CD pipeline.',
    status: 'Implemented',
    description:
      'A full-stack web application made of a frontend, a backend API and a PostgreSQL database, delivered with an automated CI/CD pipeline.',
    context: {
      label: 'Purpose',
      text: 'A personal project to deliver a full-stack application end to end: containers, automated builds, an image registry and deployment to a cloud server.',
    },
    stack: [
      'Docker',
      'Docker Compose',
      'PostgreSQL',
      'GitHub Actions',
      'GHCR',
      'Azure Linux VM',
      'SSH',
    ],
    implemented: [
      'Frontend, backend API and PostgreSQL database',
      'Containerized all three services with Docker',
      'Orchestrated the full stack with Docker Compose',
      'Automated pipeline that builds images, pushes them to GHCR and deploys over SSH',
    ],
    inDevelopment: [],
    roadmap: [],
    devops: [
      'Docker images for the frontend, backend and PostgreSQL database.',
      'Docker Compose to run the full stack together.',
      'GitHub Actions pipeline: build images, push to GitHub Container Registry, deploy to an Azure Linux VM over SSH.',
    ],
    challenges: [],
    links: {},
    screenshots: [],
    diagram: {
      title: 'Inspire-Ink deployment workflow',
      status: 'Implemented',
      stages: [
        {
          title: 'Develop',
          nodes: [
            {
              id: 'dev',
              label: 'Developer',
              icon: 'code',
              detail: 'Writes the code and pushes it with Git.',
            },
          ],
        },
        {
          title: 'Source',
          nodes: [
            {
              id: 'repo',
              label: 'GitHub repository',
              icon: 'github',
              detail: 'Stores the code and triggers the pipeline on push.',
            },
          ],
        },
        {
          title: 'CI/CD',
          nodes: [
            {
              id: 'actions',
              label: 'GitHub Actions',
              icon: 'githubactions',
              detail: 'Builds the Docker images, pushes them to GHCR and starts the deployment.',
            },
          ],
        },
        {
          title: 'Registry',
          nodes: [
            {
              id: 'ghcr',
              label: 'GHCR',
              icon: 'ghcr',
              detail: 'Stores the built images.',
            },
          ],
        },
        {
          title: 'Azure Linux VM',
          nodes: [
            {
              id: 'ssh',
              label: 'SSH deployment',
              icon: 'ssh',
              detail: 'The pipeline connects to the VM over SSH to deploy the application.',
            },
            {
              id: 'frontend',
              label: 'Frontend container',
              icon: 'docker',
              detail: 'Serves the user interface.',
            },
            {
              id: 'backend',
              label: 'Backend API container',
              icon: 'docker',
              detail: 'Exposes the API used by the frontend.',
            },
            {
              id: 'db',
              label: 'PostgreSQL container',
              icon: 'postgresql',
              detail:
                'Stores the application data. The three containers run together with Docker Compose.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'fastapi-microservices',
    name: 'FastAPI Microservices App',
    tagline: 'Frontend plus multiple independent Python microservices.',
    status: 'Implemented',
    description:
      'A web application with a frontend and multiple Python FastAPI microservices, each running in its own container.',
    context: {
      label: 'Purpose',
      text: 'A personal project to build independent REST services and deploy all of them automatically with the same CI/CD flow.',
    },
    stack: [
      'Python',
      'FastAPI',
      'REST APIs',
      'Docker',
      'GitHub Actions',
      'GHCR',
      'Azure VM',
      'Linux',
    ],
    implemented: [
      'REST API services built with FastAPI',
      'Services connected to the frontend',
      'Every service packaged as a separate Docker image',
      'All services deployed automatically to an Azure VM',
    ],
    inDevelopment: [],
    roadmap: [],
    devops: [
      'One Docker image per service.',
      'The same GitHub Actions, GHCR and SSH deployment flow as Inspire-Ink.',
      'Linux server managed with Git and the command line.',
    ],
    challenges: [],
    links: {},
    screenshots: [],
    diagram: {
      title: 'Frontend to microservices communication',
      caption: 'Service names and count are generalised here.',
      status: 'Implemented',
      stages: [
        {
          title: 'Client',
          nodes: [
            {
              id: 'browser',
              label: 'User browser',
              icon: 'browser',
              detail: 'Loads the frontend and interacts with the application.',
            },
          ],
        },
        {
          title: 'Frontend',
          nodes: [
            {
              id: 'frontend',
              label: 'Frontend container',
              icon: 'docker',
              detail: 'Serves the interface and calls the services over REST.',
            },
          ],
        },
        {
          title: 'REST over HTTP',
          nodes: [
            {
              id: 'svc-a',
              label: 'FastAPI service A',
              icon: 'fastapi',
              detail: 'An independent service in its own container with its own Docker image.',
            },
            {
              id: 'svc-b',
              label: 'FastAPI service B',
              icon: 'fastapi',
              detail: 'Another independent service. Services are deployed separately.',
            },
            {
              id: 'svc-n',
              label: 'Further services',
              icon: 'fastapi',
              detail: 'The application contains multiple services; each follows the same pattern.',
            },
          ],
        },
      ],
    },
  },
]
