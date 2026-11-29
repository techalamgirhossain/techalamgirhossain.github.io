import type { Locale } from '@/content/site';

/**
 * Interface text (buttons, headings, labels). Your own content lives in
 * content/site.ts; you only need this file to change the wording of the
 * site's fixed labels.
 */
export const ui = {
  en: {
    langName: 'English',
    skip: 'Skip to content',
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      research: 'Research',
      experience: 'Experience',
      creative: 'Creative',
      contact: 'Contact',
    },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeLight: 'Switch to light theme',
    themeDark: 'Switch to dark theme',
    languageLabel: 'Language',
    email: 'Email',

    viewProjects: 'View projects',
    downloadCv: 'Download CV',
    getInTouch: 'Get in touch',
    about: 'About',
    lookingFor: 'What I am looking for',
    skills: 'Skills',
    skillsNote: 'Two disciplines, one habit of checking',
    checksPassed: (n: number) => `${n} of ${n} checks passed`,
    projects: 'Projects',
    pipelineStages: 'Pipeline stages',
    readCaseStudy: 'Read the case study',
    seeAllProjects: 'See all projects',
    beyondCode: 'Beyond the code',
    creativeLink: 'Stories, recitations and AI-animated videos',
    allVideos: 'See it in the Creative section',
    experience: 'Experience',
    work: 'Work',
    education: 'Education',
    certifications: 'Certifications',
    contact: 'Contact',
    contactLead: 'Hiring for QA, test automation or computer vision? Write to me.',

    projectsIntro: 'Work from both sides of my profile. Filter by discipline to see what is relevant to you.',
    filterLabel: 'Filter projects',
    filters: { all: 'All', testing: 'Testing', aiml: 'AI/ML' },
    showing: (a: number, b: number) => `Showing ${a} of ${b} projects`,
    technologies: 'Technologies',
    caseStudy: 'Case study',
    paper: 'Paper',
    demo: 'Demo',

    problem: 'The problem',
    pipeline: 'The pipeline',
    pipelineNote: 'Select a stage to see what it does',
    architecture: 'Architecture',
    role: 'My role',
    stack: 'Tech stack',
    results: 'Results',
    readAbstract: 'Read the thesis abstract',
    allProjects: 'All projects',
    arch: {
      label: 'System architecture, from cameras to alert',
      cameras: 'Store cameras',
      camerasItems: ['Live surveillance video', 'Frames decoded with OpenCV'],
      edge: 'Edge device',
      edgeItems: ['Person detection (YOLO)', 'Tracking (DeepSORT)', 'Behaviour recognition (3D-CNN)', 'Optimised for real-time inference'],
      staff: 'Store staff',
      staffItems: ['Real-time alert when behaviour looks suspicious'],
      caption: 'Inference runs on an edge device close to the cameras, so an alert can reach staff while the person is still in the store.',
    },

    research: 'Research',
    researchIntro: 'My thesis work in computer vision, the literature behind it, and what I have published so far.',
    abstract: 'Thesis abstract',
    draft: 'Draft',
    seeCaseStudy: 'See the full case study',
    literature: 'Literature review',
    publications: 'Publications',
    viewIeee: 'View on IEEE Xplore',

    creativeKicker: 'Stories, recitations and animated videos',
    creativeTabsLabel: 'Creative work',
    tabs: { stories: 'Fictional stories', recitations: 'Recitations', videos: 'AI-animated videos' },
    noStories: 'No stories published yet.',
    noRecitations: 'No recitations published yet.',
    noVideos: 'No videos published yet.',
    author: 'Author',
    language: 'Language',
    duration: 'Duration',
    readText: 'Read the text',
    madeWith: 'Made with:',
    captions: ', captions available',
    sample: '(sample)',
    recordingToAdd: 'Recording to be added',
    play: 'Play',
    minRead: (n: number) => `${n} min read`,
    languages: { en: 'English', bn: 'Bengali', de: 'German' } as Record<string, string>,
    backToStories: 'Back to all stories',
    by: 'By',
    moreCreative: 'More stories, recitations and videos',

    form: {
      name: 'Your name',
      email: 'Your email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending message',
      sent: 'Message sent. I will reply by email.',
      mail: 'Your email app should now be open with the message filled in. Press send there to finish.',
      error: 'The message could not be sent. Email me directly at',
      subject: 'Portfolio enquiry from',
    },

    notFound: 'Page not found',
    notFoundText: 'This address does not match any page on the site.',
    goHome: 'Go to the home page',

    meta: {
      projects: 'Projects',
      projectsDesc: 'Testing and AI/ML projects by Md Alamgir Hossain: real-time shoplifting detection, test automation with Playwright and Selenium, and published research.',
      research: 'Research',
      researchDesc: 'Research by Md Alamgir Hossain: master’s thesis on real-time shoplifting detection with deep learning, literature review topics and an IEEE publication.',
      creative: 'Beyond the code',
      creativeDesc: 'Fictional stories, poetry recitations and AI-animated storytelling videos by Md Alamgir Hossain.',
    },
  },

  de: {
    langName: 'Deutsch',
    skip: 'Zum Inhalt springen',
    nav: {
      about: 'Über mich',
      skills: 'Kenntnisse',
      projects: 'Projekte',
      research: 'Forschung',
      experience: 'Werdegang',
      creative: 'Kreatives',
      contact: 'Kontakt',
    },
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    themeLight: 'Zum hellen Design wechseln',
    themeDark: 'Zum dunklen Design wechseln',
    languageLabel: 'Sprache',
    email: 'E-Mail',

    viewProjects: 'Projekte ansehen',
    downloadCv: 'Lebenslauf herunterladen',
    getInTouch: 'Kontakt aufnehmen',
    about: 'Über mich',
    lookingFor: 'Was ich suche',
    skills: 'Kenntnisse',
    skillsNote: 'Zwei Disziplinen, eine Gewohnheit: prüfen',
    checksPassed: (n: number) => `${n} von ${n} Prüfungen bestanden`,
    projects: 'Projekte',
    pipelineStages: 'Stufen der Pipeline',
    readCaseStudy: 'Zur Fallstudie',
    seeAllProjects: 'Alle Projekte ansehen',
    beyondCode: 'Jenseits des Codes',
    creativeLink: 'Geschichten, Rezitationen und KI-animierte Videos',
    allVideos: 'Im Bereich Kreatives ansehen',
    experience: 'Werdegang',
    work: 'Berufserfahrung',
    education: 'Ausbildung',
    certifications: 'Zertifikate',
    contact: 'Kontakt',
    contactLead: 'Sie suchen Verstärkung für QA, Testautomatisierung oder Computer Vision? Schreiben Sie mir.',

    projectsIntro: 'Arbeiten aus beiden Bereichen meines Profils. Filtern Sie nach Disziplin, um zu sehen, was für Sie relevant ist.',
    filterLabel: 'Projekte filtern',
    filters: { all: 'Alle', testing: 'Testen', aiml: 'KI/ML' },
    showing: (a: number, b: number) => `${a} von ${b} Projekten`,
    technologies: 'Technologien',
    caseStudy: 'Fallstudie',
    paper: 'Paper',
    demo: 'Demo',

    problem: 'Das Problem',
    pipeline: 'Die Pipeline',
    pipelineNote: 'Wählen Sie eine Stufe, um zu sehen, was sie tut',
    architecture: 'Architektur',
    role: 'Meine Rolle',
    stack: 'Tech-Stack',
    results: 'Ergebnisse',
    readAbstract: 'Zusammenfassung der Arbeit lesen',
    allProjects: 'Alle Projekte',
    arch: {
      label: 'Systemarchitektur, von den Kameras bis zum Alarm',
      cameras: 'Ladenkameras',
      camerasItems: ['Live-Überwachungsvideo', 'Bilder mit OpenCV dekodiert'],
      edge: 'Edge-Gerät',
      edgeItems: ['Personenerkennung (YOLO)', 'Tracking (DeepSORT)', 'Verhaltenserkennung (3D-CNN)', 'Optimiert für Echtzeit-Inferenz'],
      staff: 'Personal',
      staffItems: ['Alarm in Echtzeit bei verdächtigem Verhalten'],
      caption: 'Die Inferenz läuft auf einem Edge-Gerät nahe den Kameras, sodass ein Alarm das Personal erreicht, solange die Person noch im Geschäft ist.',
    },

    research: 'Forschung',
    researchIntro: 'Meine Arbeit in der Computer Vision, die Literatur dahinter und meine bisherigen Veröffentlichungen.',
    abstract: 'Zusammenfassung der Masterarbeit',
    draft: 'Entwurf',
    seeCaseStudy: 'Zur vollständigen Fallstudie',
    literature: 'Literaturüberblick',
    publications: 'Veröffentlichungen',
    viewIeee: 'Auf IEEE Xplore ansehen',

    creativeKicker: 'Geschichten, Rezitationen und animierte Videos',
    creativeTabsLabel: 'Kreative Arbeiten',
    tabs: { stories: 'Geschichten', recitations: 'Rezitationen', videos: 'KI-animierte Videos' },
    noStories: 'Noch keine Geschichten veröffentlicht.',
    noRecitations: 'Noch keine Rezitationen veröffentlicht.',
    noVideos: 'Noch keine Videos veröffentlicht.',
    author: 'Autor',
    language: 'Sprache',
    duration: 'Dauer',
    readText: 'Text lesen',
    madeWith: 'Erstellt mit:',
    captions: ', mit Untertiteln',
    sample: '(Beispiel)',
    recordingToAdd: 'Aufnahme folgt',
    play: 'Abspielen',
    minRead: (n: number) => `${n} Min. Lesezeit`,
    languages: { en: 'Englisch', bn: 'Bengalisch', de: 'Deutsch' } as Record<string, string>,
    backToStories: 'Zurück zu allen Geschichten',
    by: 'Von',
    moreCreative: 'Weitere Geschichten, Rezitationen und Videos',

    form: {
      name: 'Ihr Name',
      email: 'Ihre E-Mail-Adresse',
      message: 'Nachricht',
      send: 'Nachricht senden',
      sending: 'Nachricht wird gesendet',
      sent: 'Nachricht gesendet. Ich antworte per E-Mail.',
      mail: 'Ihr E-Mail-Programm sollte sich jetzt mit der ausgefüllten Nachricht geöffnet haben. Klicken Sie dort auf Senden.',
      error: 'Die Nachricht konnte nicht gesendet werden. Schreiben Sie mir direkt an',
      subject: 'Anfrage über das Portfolio von',
    },

    notFound: 'Seite nicht gefunden',
    notFoundText: 'Unter dieser Adresse gibt es keine Seite.',
    goHome: 'Zur Startseite',

    meta: {
      projects: 'Projekte',
      projectsDesc: 'Test- und KI/ML-Projekte von Md Alamgir Hossain: Ladendiebstahlerkennung in Echtzeit, Testautomatisierung mit Playwright und Selenium und veröffentlichte Forschung.',
      research: 'Forschung',
      researchDesc: 'Forschung von Md Alamgir Hossain: Masterarbeit zur Ladendiebstahlerkennung in Echtzeit mit Deep Learning, Literaturüberblick und eine IEEE-Veröffentlichung.',
      creative: 'Jenseits des Codes',
      creativeDesc: 'Geschichten, Gedichtrezitationen und KI-animierte Videos von Md Alamgir Hossain.',
    },
  },
};

export type Dict = (typeof ui)['en'];

/** Builds a link for the given language: '/projects/' -> '/de/projects/'. */
export function lp(locale: Locale, path: string): string {
  if (locale === 'en') return path;
  return path === '/' ? '/de/' : `/de${path}`;
}

/** Works out the language from a URL path (without the base path). */
export function localeFromPath(pathname: string): Locale {
  return pathname === '/de' || pathname.startsWith('/de/') ? 'de' : 'en';
}

/** The same page in the other language. */
export function switchPath(pathname: string, to: Locale): string {
  const bare = localeFromPath(pathname) === 'de' ? pathname.replace(/^\/de(?=\/|$)/, '') || '/' : pathname;
  return lp(to, bare);
}
