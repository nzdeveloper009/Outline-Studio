import type { ModulePreset, CategoryMeta } from '../types/outline'
import { generateModulePresetsForCategory } from '../utils/categoryGenerator'
import { getCategoryMeta } from './catalog'

const mobile: ModulePreset[] = [
  {
    id: 'm-setup',
    title: 'Setup & Kotlin Basics',
    label: 'WEEK 1 · FOUNDATIONS',
    description: 'Install Android Studio, run your first app, and learn Kotlin syntax.',
    bullets: ['Install & configure Android Studio + JDK', 'Variables, types, functions & control flow', 'Project anatomy: manifest, Gradle, modules', 'Run on emulator & physical device'],
    chips: [{ label: 'Android Studio Setup', url: 'https://developer.android.com/studio/install' }, { label: 'Kotlin Basics', url: 'https://kotlinlang.org/docs/basic-syntax.html' }],
  },
  {
    id: 'm-compose',
    title: 'UI with Jetpack Compose',
    label: 'WEEK 3 · FOUNDATIONS',
    description: 'Build modern declarative interfaces with composable functions.',
    bullets: ['Composable functions & previews', 'Text, Image, Button & Modifiers', 'Column, Row, Box layouts', 'Theming with Material 3'],
    chips: [{ label: 'Compose Basics', url: 'https://developer.android.com/jetpack/compose/documentation' }],
  },
  {
    id: 'm-apis',
    title: 'Networking & APIs',
    label: 'WEEK 7 · REAL APPS',
    description: 'Fetch live data using Retrofit or Ktor with coroutines.',
    bullets: ['HTTP & REST fundamentals', 'Retrofit setup & JSON parsing', 'Kotlin coroutines & suspend functions', 'Loading / error / success states'],
    chips: [{ label: 'Retrofit', url: 'https://square.github.io/retrofit/' }, { label: 'Coroutines', url: 'https://developer.android.com/kotlin/coroutines' }],
  },
  {
    id: 'm-publish',
    title: 'Publish to Google Play',
    label: 'WEEK 12 · SHIP IT',
    description: 'Sign, build a release bundle, and launch your capstone project.',
    bullets: ['App signing & release build', 'Generating an Android App Bundle (AAB)', 'Play Console & store listing', 'Capstone demo day'],
    chips: [{ label: 'Publish Overview', url: 'https://developer.android.com/studio/publish' }],
  },
]

const ai: ModulePreset[] = [
  {
    id: 'ai-intro',
    title: 'Introduction to Machine Learning',
    label: 'WEEK 1 · FOUNDATIONS',
    description: 'Understand ML concepts, datasets, and the learning pipeline.',
    bullets: ['What is ML vs AI vs DL', 'Supervised vs unsupervised learning', 'Train/validation/test splits', 'Scikit-learn first model'],
    chips: [{ label: 'ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' }],
  },
  {
    id: 'ai-nn',
    title: 'Neural Networks & PyTorch',
    label: 'WEEK 4 · CORE',
    description: 'Build and train neural networks with PyTorch.',
    bullets: ['Tensors & autograd', 'Building a simple NN', 'Loss functions & optimizers', 'GPU training basics'],
    chips: [{ label: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' }],
  },
  {
    id: 'ai-llm',
    title: 'LLMs & Prompt Engineering',
    label: 'WEEK 8 · ADVANCED',
    description: 'Work with large language models and build AI-powered apps.',
    bullets: ['Transformer architecture overview', 'Prompt engineering techniques', 'RAG basics', 'API integration (OpenAI/Gemini)'],
    chips: [{ label: 'Prompt Engineering', url: 'https://platform.openai.com/docs/guides/prompt-engineering' }],
  },
]

const cyber: ModulePreset[] = [
  {
    id: 'cy-recon',
    title: 'Reconnaissance & OSINT',
    label: 'WEEK 1 · FOUNDATIONS',
    description: 'Gather intelligence ethically using OSINT tools and techniques.',
    bullets: ['Passive vs active recon', 'DNS & subdomain enumeration', 'Social engineering awareness', 'Legal & ethical boundaries'],
    chips: [{ label: 'OWASP Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/' }],
  },
  {
    id: 'cy-web',
    title: 'Web Application Security',
    label: 'WEEK 5 · OFFENSE',
    description: 'Find and exploit common web vulnerabilities in lab environments.',
    bullets: ['OWASP Top 10 overview', 'SQL injection & XSS labs', 'Burp Suite basics', 'Authentication flaws'],
    chips: [{ label: 'PortSwigger Academy', url: 'https://portswigger.net/web-security' }],
  },
]

const devops: ModulePreset[] = [
  {
    id: 'do-docker',
    title: 'Docker & Containers',
    label: 'WEEK 2 · FOUNDATIONS',
    description: 'Containerize applications with Docker.',
    bullets: ['Images, containers, volumes', 'Dockerfile best practices', 'Docker Compose multi-service', 'Registry & tagging'],
    chips: [{ label: 'Docker Docs', url: 'https://docs.docker.com/get-started/' }],
  },
  {
    id: 'do-k8s',
    title: 'Kubernetes Essentials',
    label: 'WEEK 6 · ORCHESTRATION',
    description: 'Deploy and scale apps on Kubernetes.',
    bullets: ['Pods, Services, Deployments', 'kubectl essentials', 'ConfigMaps & Secrets', 'Helm intro'],
    chips: [{ label: 'K8s Basics', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' }],
  },
]

const automation: ModulePreset[] = [
  {
    id: 'au-script',
    title: 'Scripting for Automation',
    label: 'WEEK 1 · FOUNDATIONS',
    description: 'Automate repetitive tasks with Python scripting.',
    bullets: ['Python automation basics', 'File & folder operations', 'Scheduling with cron/Task Scheduler', 'Error handling & logging'],
    chips: [{ label: 'Python Automate', url: 'https://docs.python.org/3/tutorial/' }],
  },
  {
    id: 'au-test',
    title: 'Test Automation',
    label: 'WEEK 5 · QUALITY',
    description: 'Build automated test suites for web and API testing.',
    bullets: ['Unit vs integration vs E2E', 'Selenium / Playwright intro', 'API testing with Postman', 'CI test pipelines'],
    chips: [{ label: 'Playwright', url: 'https://playwright.dev/docs/intro' }],
  },
]

const web: ModulePreset[] = [
  {
    id: 'we-html',
    title: 'HTML, CSS & Responsive UI',
    label: 'WEEK 1 · FRONTEND',
    description: 'Build responsive layouts and modern CSS.',
    bullets: ['Semantic HTML5', 'Flexbox & Grid', 'Mobile-first design', 'CSS variables & theming'],
    chips: [{ label: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web' }],
  },
  {
    id: 'we-react',
    title: 'React & Component Architecture',
    label: 'WEEK 4 · FRONTEND',
    description: 'Build interactive UIs with React.',
    bullets: ['Components, props, state', 'Hooks: useState, useEffect', 'React Router', 'Forms & validation'],
    chips: [{ label: 'React Docs', url: 'https://react.dev/learn' }],
  },
  {
    id: 'we-mern',
    title: 'MERN Stack Integration',
    label: 'WEEK 8 · FULL STACK',
    description: 'Connect MongoDB, Express, React, and Node into one app.',
    bullets: ['REST API design', 'MongoDB schemas & queries', 'JWT authentication', 'Deploy full-stack app'],
    chips: [{ label: 'Express Guide', url: 'https://expressjs.com/en/guide/routing.html' }],
  },
]

export const MODULE_PRESETS: Record<string, ModulePreset[]> = {
  mobile,
  ai,
  cybersecurity: cyber,
  devops,
  automation,
  web,
}

export function getPresetsForCategory(category: string, meta?: CategoryMeta): ModulePreset[] {
  const direct = MODULE_PRESETS[category]
  if (direct) return direct
  const cat = meta ?? getCategoryMeta(category)
  if (cat.presetSeed && MODULE_PRESETS[cat.presetSeed]) return MODULE_PRESETS[cat.presetSeed]
  if (cat.custom) return generateModulePresetsForCategory(cat)
  return mobile
}
