import { v4 as uuid } from 'uuid'
import type { OutlineData, WeekModule } from '../types/outline'
import { getCategoryMeta } from './catalog'

function week(
  number: number,
  title: string,
  label: string,
  description: string,
  bullets: string[],
  chips: { label: string; url: string }[],
): WeekModule {
  return {
    id: uuid(),
    number,
    title,
    label,
    description,
    bullets,
    chips: chips.map((c) => ({ id: uuid(), ...c })),
  }
}

export function createDefaultOutline(categoryId: string = 'mobile'): OutlineData {
  const cat = getCategoryMeta(categoryId)

  return {
    category: categoryId,
    templateId: cat.recommendedTemplates[0],
    palette: { ...cat.suggestedPalette },
    fontId: 'inter',
    pageSize: 'a4',
    textDirection: 'ltr',
    title: cat.defaultTitle,
    subtitle: 'Summer Student Workshop · 2026',
    organization: 'Department of Computer Science · University of Gujrat',
    schedule: 'Starts 04 July 2026 (Sat) | Sat & Sun | 10:00–12:00 | 2 hours / session',
    eligibility: 'Eligibility: 4th semester to on-going UOG students',
    intro:
      'A 12-weekend, hands-on roadmap that takes you from fundamentals to publishing a complete project. Every session is build-first, with three stackable certificates along the way.',
    tracks: [
      {
        id: uuid(),
        name: 'BEGINNER CERTIFICATE TRACK',
        weeksLabel: 'Weeks 1–4 · Month 1',
        levelCards: [
          { title: 'Beginner', after: 'AFTER MONTH 1', description: 'Build basic interactive apps' },
          { title: 'Intermediate', after: 'AFTER MONTH 2', description: 'Build real, data-driven apps' },
          { title: 'Advanced', after: 'AFTER MONTH 3', description: 'Architect & publish an app' },
        ],
        weeks: [
          week(1, 'Setup & Kotlin Basics', 'WEEK 1 · FOUNDATIONS',
            'Install Android Studio, run your first app, and learn Kotlin syntax.',
            ['Install & configure Android Studio + JDK', 'Variables, types, functions & control flow in Kotlin',
              'Project anatomy: manifest, Gradle, modules', 'Run on emulator & a physical device'],
            [{ label: 'Android Studio Setup', url: 'https://developer.android.com/studio/install' },
              { label: 'Kotlin Basics', url: 'https://kotlinlang.org/docs/basic-syntax.html' }]),
          week(2, 'Kotlin OOP & Collections', 'WEEK 2 · FOUNDATIONS',
            'Classes, objects, null-safety, and working with lists and maps.',
            ['Classes, objects, data classes & inheritance', 'Null-safety: ?, !!, ?: and safe calls',
              'Lists, maps, sets & lambda expressions', 'Scope functions: let, apply, run'],
            [{ label: 'Kotlin Classes', url: 'https://kotlinlang.org/docs/classes.html' },
              { label: 'Collections Guide', url: 'https://kotlinlang.org/docs/collections-overview.html' }]),
          week(3, 'UI with Jetpack Compose', 'WEEK 3 · FOUNDATIONS',
            'Build modern declarative interfaces with composable functions.',
            ['Composable functions & previews', 'Text, Image, Button & Modifiers',
              'Column, Row, Box layouts', 'Theming with Material 3'],
            [{ label: 'Compose Basics', url: 'https://developer.android.com/jetpack/compose/documentation' },
              { label: 'Compose Tutorial', url: 'https://developer.android.com/codelabs/jetpack-compose-basics' }]),
          week(4, 'State & First Project', 'WEEK 4 · FOUNDATIONS',
            'Handle UI state, user input, and ship a mini counter/notes app.',
            ['State, remember & mutableStateOf', 'Handling clicks & text input',
              'Lists with LazyColumn', 'Build & demo a small interactive app'],
            [{ label: 'State in Compose', url: 'https://developer.android.com/jetpack/compose/state' },
              { label: 'Lists & Grids', url: 'https://developer.android.com/jetpack/compose/lists' }]),
        ],
        certificateTitle: 'Beginner Certificate',
        certificateDescription: 'Awarded after Month 1 — you can build basic interactive apps.',
      },
      {
        id: uuid(),
        name: 'INTERMEDIATE CERTIFICATE TRACK',
        weeksLabel: 'Weeks 5–8 · Month 2',
        levelCards: [],
        weeks: [
          week(5, 'Navigation & Multi-Screen', 'WEEK 5 · REAL APPS',
            'Move between screens and pass data using Navigation Compose.',
            ['NavController & NavHost setup', 'Defining routes & passing arguments',
              'Bottom navigation bars', 'Back stack management'],
            [{ label: 'Navigation Compose', url: 'https://developer.android.com/jetpack/compose/navigation' },
              { label: 'Nav Codelab', url: 'https://developer.android.com/codelabs/basic-android-kotlin-compose-navigation' }]),
          week(6, 'Architecture: MVVM / MVI', 'WEEK 6 · REAL APPS',
            'Separate concerns with ViewModel, state holders, and clean layers.',
            ['ViewModel & lifecycle awareness', 'UI state with StateFlow / UiState',
              'MVVM vs MVI: when to use each', 'Unidirectional data flow (UDF)', 'Repository pattern intro'],
            [{ label: 'App Architecture Guide', url: 'https://developer.android.com/topic/architecture' },
              { label: 'ViewModel', url: 'https://developer.android.com/topic/libraries/architecture/viewmodel' }]),
          week(7, 'Networking & APIs', 'WEEK 7 · REAL APPS',
            'Fetch live data from the internet using Retrofit or Ktor with coroutines.',
            ['HTTP & REST API fundamentals', 'Retrofit setup & JSON parsing',
              'Ktor Client as a Kotlin-first alternative', 'Kotlin coroutines & suspend functions',
              'Loading / error / success states'],
            [{ label: 'Kotlin Coroutines', url: 'https://developer.android.com/kotlin/coroutines' },
              { label: 'Retrofit', url: 'https://square.github.io/retrofit/' },
              { label: 'Ktor Client', url: 'https://ktor.io/docs/client-create-new-application.html' }]),
          week(8, 'Local Storage with Room', 'WEEK 8 · REAL APPS',
            'Persist data on-device with the Room database and DataStore.',
            ['Room entities, DAOs & database', 'Queries with Flow', 'DataStore for preferences', 'Offline-first patterns'],
            [{ label: 'Room Database', url: 'https://developer.android.com/training/data-storage/room' },
              { label: 'DataStore', url: 'https://developer.android.com/topic/libraries/architecture/datastore' }]),
        ],
        certificateTitle: 'Intermediate Certificate',
        certificateDescription: 'Awarded after Month 2 — you can build real, data-driven apps.',
      },
      {
        id: uuid(),
        name: 'ADVANCED CERTIFICATE TRACK',
        weeksLabel: 'Weeks 9–12 · Month 3',
        levelCards: [],
        weeks: [
          week(9, 'Firebase & Authentication', 'WEEK 9 · SHIP IT',
            'Add cloud auth, Firestore, and real-time backend features.',
            ['Firebase project setup', 'Email & Google sign-in', 'Cloud Firestore CRUD', 'Security rules basics'],
            [{ label: 'Firebase for Android', url: 'https://firebase.google.com/docs/android/setup' },
              { label: 'Authentication', url: 'https://firebase.google.com/docs/auth/android/start' }]),
          week(10, 'Background Work & Notifications', 'WEEK 10 · SHIP IT',
            'Run tasks in the background and engage users with notifications.',
            ['WorkManager for deferred tasks', 'Local & push notifications', 'Runtime permissions', 'Foreground services overview'],
            [{ label: 'WorkManager', url: 'https://developer.android.com/topic/libraries/architecture/workmanager' },
              { label: 'Notifications', url: 'https://developer.android.com/develop/ui/views/notifications' }]),
          week(11, 'Testing, Performance & Quality', 'WEEK 11 · SHIP IT',
            'Write tests, profile your app, and follow production best practices.',
            ['Unit & UI testing basics', 'App performance profiling', 'Crash handling & logging',
              'Material design & accessibility polish'],
            [{ label: 'Testing Apps', url: 'https://developer.android.com/training/testing' },
              { label: 'Performance', url: 'https://developer.android.com/topic/performance' }]),
          week(12, 'Publish to Google Play', 'WEEK 12 · SHIP IT',
            'Sign, build a release bundle, and launch your capstone project.',
            ['App signing & release build', 'Generating an Android App Bundle (AAB)',
              'Play Console & store listing', 'Capstone project demo day'],
            [{ label: 'Publish Overview', url: 'https://developer.android.com/studio/publish' },
              { label: 'Play Console', url: 'https://play.google.com/console/about/' }]),
        ],
        certificateTitle: 'Advanced Certificate',
        certificateDescription: '',
      },
    ],
    whatsapp: {
      enabled: true,
      groupTitle: 'Mobile App Development · WhatsApp Group',
      groupUrl: 'https://chat.whatsapp.com/H21Omla1viIGLMRZVcpQyW',
      qrImage: null,
      autoGenerateQr: true,
    },
    resources: [
      { id: uuid(), title: 'Official Android Developers', url: 'https://developer.android.com' },
      { id: uuid(), title: 'Android Courses & Codelabs', url: 'https://developer.android.com/courses' },
      { id: uuid(), title: 'Jetpack Compose', url: 'https://developer.android.com/jetpack/compose' },
      { id: uuid(), title: 'Kotlin Documentation', url: 'https://kotlinlang.org/docs/home.html' },
      { id: uuid(), title: 'Android Developer Community', url: 'https://developer.android.com/community' },
      { id: uuid(), title: 'Instructor — LinkedIn', url: 'https://pk.linkedin.com/in/syed-nokhaiz-al-hassan-mark' },
      { id: uuid(), title: 'Instructor — GitHub', url: 'https://github.com/nzdeveloper009' },
      { id: uuid(), title: 'Instructor — Instagram', url: 'https://www.instagram.com/_iamnokhaiz/' },
      { id: uuid(), title: 'Hayatian Computing Society', url: 'https://www.instagram.com/hcsuog/' },
    ],
    images: { logo: null, profile: null, certificateBadge: null },
    instructor: {
      enabled: true,
      name: 'Syed Nokhaiz Al Hassan',
      email: 'instructor@uog.edu.pk',
      linkedin: 'https://pk.linkedin.com/in/syed-nokhaiz-al-hassan-mark',
    },
    footerOrg: 'Hayatian Computing Society, UOG',
  }
}

export function createCategorySample(categoryId: string): OutlineData {
  const base = createDefaultOutline(categoryId)
  const cat = getCategoryMeta(categoryId)
  base.title = cat.defaultTitle
  base.templateId = cat.recommendedTemplates[0]
  base.palette = { ...cat.suggestedPalette }

  if (cat.custom) {
    base.intro = `A hands-on ${cat.name} roadmap with practical modules, stackable certificates, and real projects.`
    base.whatsapp.groupTitle = `${cat.name} · WhatsApp Group`
  }

  if (categoryId !== 'mobile') {
    base.tracks = base.tracks.map((track, ti) => ({
      ...track,
      id: uuid(),
      weeks: track.weeks.map((w, wi) => ({
        ...w,
        id: uuid(),
        number: ti * 4 + wi + 1,
        title: w.title.replace(/Android|Kotlin|Compose|Firebase|Play/i, (m) => {
          const map: Record<string, string> = {
            Android: cat.shortName,
            Kotlin: 'Core',
            Compose: 'UI',
            Firebase: 'Cloud',
            Play: 'Deploy',
          }
          return map[m] ?? m
        }),
      })),
    }))
    base.whatsapp.groupTitle = `${cat.name} · WhatsApp Group`
  }
  return base
}
