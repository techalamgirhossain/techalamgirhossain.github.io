/**
 * ALL STRUCTURED SITE CONTENT LIVES IN THIS FILE.
 *
 * Edit this file to update the site. You never need to touch the components.
 * Stories are the one exception: each story is a Markdown file in
 * content/stories/ (see the README).
 *
 * The site is bilingual. Every piece of visible text has two versions:
 *   { en: 'English text', de: 'Deutscher Text' }
 * English pages live at /, German pages at /de/. When you change a text,
 * change both versions.
 *
 * Anything marked TODO is a placeholder or an empty value waiting for your
 * real details. Empty strings ('') are safe: the site hides a link, button or
 * player until its value is filled in.
 */

/* ------------------------------------------------------------------ types */

export type Locale = 'en' | 'de';
export const locales: Locale[] = ['en', 'de'];

/** A value with an English and a German version. */
export type Loc<T = string> = Record<Locale, T>;

export type Category = 'testing' | 'aiml';

export interface Project {
  slug: string;
  title: Loc;
  /** One line: what came out of it. */
  outcome: Loc;
  category: Category;
  tags: Loc<string[]>;
  /** Leave empty to hide the link. */
  github: string;
  demo: string;
  /** Internal page for a full case study, e.g. '/projects/shoplifting-detection/'. */
  caseStudy?: string;
  /** Show on the home page. */
  featured?: boolean;
}

export interface Embed {
  /** 'file' plays a video stored in public/ on this site. */
  provider: 'youtube' | 'vimeo' | 'file';
  /**
   * YouTube or Vimeo: the video ID only, e.g. 'dQw4w9WgXcQ'.
   * 'file': the path of the file in public/, e.g. '/videos/my-video.mp4'.
   * Empty = "to be added".
   */
  id: string;
  /** 'file' only: still image shown before playback, e.g. '/videos/my-video-poster.jpg'. */
  poster?: string;
}

export interface Recitation {
  title: Loc;
  /** Author of the piece being recited. */
  author: Loc;
  language: Loc;
  duration: string;
  embed: Embed;
  /** Optional link to a transcript or the text of the piece. */
  transcriptUrl: string;
  /** true marks the entry as a sample on the site. Remove when real. */
  sample?: boolean;
}

export interface Video {
  /** Used for links, e.g. /creative/#the-lonely-guitar. */
  slug: string;
  title: Loc;
  duration: string;
  /** One line on the tools used to make it. Leave empty to hide the line. */
  tools: Loc;
  embed: Embed;
  /** Whether the video has captions (subtitles). */
  captions: boolean;
  /** Optional text shown under the video, one string per paragraph. */
  description?: Loc<string[]>;
  /** true also shows this video on the home page (the first featured one). */
  featured?: boolean;
  sample?: boolean;
}

/**
 * A story told on video ("Storytelling" tab of the creative page). The
 * translations shown under the video are Markdown files in
 * content/storytelling/, named <slug>.en.md and <slug>.de.md.
 */
export interface NarratedStory {
  /** Used for links, e.g. /creative/#a-journey-by-rickshaw, and for the text files. */
  slug: string;
  title: Loc;
  /** The title in the language the story was written in, e.g. Bangla. */
  originalTitle: string;
  /** BCP-47 code of the original language, e.g. 'bn'. */
  originalLanguage: string;
  /** Video length, e.g. '6:50'. */
  duration: string;
  embed: Embed;
  /** Language of the narration and of the captions in the video. */
  narration: Loc;
  /** When the original story was written (YYYY-MM-DD), or ''. */
  written: string;
  /** Credit line, e.g. who wrote, voiced and conceived it. */
  credit: Loc;
  /** Writer of the story: on the book's covers, title page and page headings. */
  author: string;
  /**
   * Optional cover pictures for the book view, 2 : 3 (e.g. 1000 x 1500 px),
   * in public/. Without them the book has a plain blue cover.
   */
  cover?: { front: string; back: string };
}

export interface TimelineItem {
  period: Loc;
  title: Loc;
  place: string;
  location: Loc;
  points: Loc<string[]>;
}

/* ------------------------------------------------------------ site basics */

export const site = {
  name: 'Md Alamgir Hossain',
  shortName: 'Alamgir Hossain',
  role: {
    en: 'Software Tester and Computer Vision Researcher',
    de: 'Softwaretester und Computer-Vision-Forscher',
  },
  // Live address. Change it if you move to a custom domain. Used for the
  // sitemap, canonical URLs and Open Graph tags.
  url: 'https://techalamgirhossain.github.io',
  description: {
    en: 'Portfolio of Md Alamgir Hossain, an ISTQB certified software tester and computer vision researcher in Essen, Germany. Test automation, API testing and real-time shoplifting detection with deep learning.',
    de: 'Portfolio von Md Alamgir Hossain, ISTQB-zertifizierter Softwaretester und Computer-Vision-Forscher in Essen. Testautomatisierung, API-Tests und Ladendiebstahlerkennung in Echtzeit mit Deep Learning.',
  },
  location: { en: 'Essen, Germany', de: 'Essen, Deutschland' },
  photo: '/images/alamgir.webp',
  photoFallback: '/images/alamgir.jpg',
  photoAlt: {
    en: 'Portrait of Md Alamgir Hossain in a white shirt',
    de: 'Porträt von Md Alamgir Hossain im weißen Hemd',
  },
  // TODO: put your CV at public/cv.pdf and set cvUrl to '/cv.pdf'.
  // For a German CV, put it at public/cv-de.pdf and set cvUrlDe to '/cv-de.pdf'.
  // While empty, the "Download CV" button is hidden (German pages fall back
  // to the English CV if only that one is set).
  cvUrl: '',
  cvUrlDe: '',
};

export const contact = {
  email: 'alamgir.hsrw@gmail.com',
  linkedin: 'https://www.linkedin.com/in/techalamgirhossain',
  scholar: 'https://scholar.google.com/citations?user=tFyXS4MAAAAJ',
  github: '', // TODO: add your GitHub profile URL
  youtube: '', // TODO: add your YouTube channel URL
  blog: '', // TODO: optional, add your blog URL
  // TODO: create a free form at https://formspree.io and paste its endpoint,
  // e.g. 'https://formspree.io/f/abcdwxyz'. While empty, the contact form
  // opens the visitor's email app with the message filled in.
  formEndpoint: '',
};

/* ------------------------------------------------------------------- hero */

export const hero = {
  availability: {
    en: 'Essen, Germany. Available (Full-Time) from February 2027.',
    de: 'Essen, Deutschland. Verfügbar (Vollzeit) ab Februar 2027.',
  },
  summary: {
    en: [
      'I test software for a living and build computer vision systems for my master’s thesis: a real-time shoplifting detection pipeline with YOLO, DeepSORT and 3D-CNNs.',
      'ISTQB certified, experienced in manual, API and automated testing with Playwright and Selenium, and published at an IEEE conference.',
    ],
    de: [
      'Beruflich teste ich Software, und in meiner Masterarbeit entwickle ich Computer-Vision-Systeme: eine Pipeline, die Ladendiebstahl in Echtzeit erkennt, mit YOLO, DeepSORT und 3D-CNNs.',
      'ISTQB-zertifiziert, erfahren in manuellen, API- und automatisierten Tests mit Playwright und Selenium, mit einer Veröffentlichung auf einer IEEE-Konferenz.',
    ],
  },
  // Shown as a list under the hero. A fact can have a linked title (see Publication).
  facts: [
    {
      label: { en: 'Certification', de: 'Zertifizierung' },
      value: { en: 'ISTQB Certified Tester, Foundation Level 4.0', de: 'ISTQB Certified Tester, Foundation Level 4.0' },
    },
    {
      label: { en: 'Thesis', de: 'Masterarbeit' },
      value: {
        en: 'Artificial Intelligence-Based Retail Theft Detection through Multi-Object Tracking and Deep Learning-Based Human Behavior Recognition Using 3D Convolutional Neural Networks',
        de: 'KI-basierte Erkennung von Diebstahl im Einzelhandel durch Multi-Object-Tracking und Deep-Learning-basierte Erkennung menschlichen Verhaltens mit 3D-Convolutional-Neural-Networks',
      },
    },
    {
      label: { en: 'Publication', de: 'Veröffentlichung' },
      value: { en: 'IEEE ICAIBD 2021', de: 'IEEE ICAIBD 2021' },
      // Optional: a linked title shown before the value. Paper titles stay in English.
      title: 'Movement Stimulation through Social Media: The Tweeted Perspective and Road Safety Movement in Bangladesh',
      href: 'https://ieeexplore.ieee.org/document/9459042',
    },
    {
      label: { en: 'Languages', de: 'Sprachen' },
      value: {
        en: 'Bengali (native), English C1, German B2',
        de: 'Bengalisch (Muttersprache), Englisch C1, Deutsch B2',
      },
    },
  ],
};

/* ------------------------------------------------------------------ about */

export const about = {
  bio: {
    en: [
      'I started as a QA engineer in Dhaka, writing and running the test cases that decide whether a release is ready. In Germany I added test automation with Playwright and Selenium, API testing, and CI/CD-based test processes during a QA internship at Backpunkt Management IT Solutions.',
      'My master’s thesis at the same company takes me into computer vision: an AI-based video surveillance system that detects shoplifting in real time, built with YOLO, DeepSORT and 3D-CNNs and optimised for edge deployment.',
      'I also write fiction. A co-authored Bengali novel was published in 2020, and the habit of imagining how a story could go wrong turns out to be useful for test design.',
    ],
    de: [
      'Angefangen habe ich als QA Engineer in Dhaka, wo ich die Testfälle geschrieben und ausgeführt habe, die entscheiden, ob ein Release fertig ist. In Deutschland kamen während meines QA-Praktikums bei Backpunkt Management IT Solutions Testautomatisierung mit Playwright und Selenium, API-Tests und CI/CD-basierte Testprozesse hinzu.',
      'Meine Masterarbeit im selben Unternehmen führt mich in die Computer Vision: ein KI-basiertes Videoüberwachungssystem, das Ladendiebstahl in Echtzeit erkennt, entwickelt mit YOLO, DeepSORT und 3D-CNNs und für den Einsatz auf Edge-Geräten optimiert.',
      'Außerdem schreibe ich Belletristik. 2020 erschien ein bengalischer Roman, an dem ich als Mitautor beteiligt war. Die Gewohnheit, mir vorzustellen, wie eine Geschichte schiefgehen könnte, hilft mir auch beim Testdesign.',
    ],
  },
  lookingFor: [
    {
      label: { en: 'Roles', de: 'Positionen' },
      value: {
        en: 'QA and test automation engineer, or computer vision and machine learning engineer',
        de: 'QA- und Testautomatisierungs-Engineer oder Computer-Vision- und Machine-Learning-Engineer',
      },
    },
    {
      label: { en: 'Location', de: 'Standort' },
      value: {
        en: 'Germany-wide',
        de: 'Deutschlandweit',
      },
    },
    {
      label: { en: 'Availability', de: 'Verfügbarkeit' },
      value: {
        en: 'Full-time from February 2027, after completing my master’s degree',
        de: 'Vollzeit ab Februar 2027, nach Abschluss meines Masterstudiums',
      },
    },
    {
      label: { en: 'Work permit', de: 'Arbeitserlaubnis' },
      value: { en: 'Valid work permit in Germany', de: 'Gültige Arbeitserlaubnis für Deutschland' },
    },
  ],
};

/* ----------------------------------------------------------------- skills */

export const skills = {
  testing: {
    title: { en: 'Testing', de: 'Testen' },
    items: {
      en: [
        'Test planning',
        'Test case design',
        'Manual, regression and exploratory testing',
        'Test automation with Playwright and Selenium',
        'API testing with Postman',
        'Performance testing',
        'Bug reporting and defect management in JIRA',
        'Test management in TestRail',
        'CI/CD-based test processes',
      ],
      de: [
        'Testplanung',
        'Testfallentwurf',
        'Manuelle, Regressions- und explorative Tests',
        'Testautomatisierung mit Playwright und Selenium',
        'API-Tests mit Postman',
        'Performancetests',
        'Fehlerberichte und Defektmanagement in JIRA',
        'Testmanagement in TestRail',
        'CI/CD-basierte Testprozesse',
      ],
    },
  },
  aiml: {
    title: { en: 'AI/ML and computer vision', de: 'KI/ML und Computer Vision' },
    // TODO: this list follows your brief. Remove anything you would not want
    // to be asked about in an interview (in both languages).
    items: {
      en: [
        'Python',
        'PyTorch and TensorFlow',
        'YOLO object detection',
        'Multi-object tracking with DeepSORT',
        'Person re-identification',
        '3D-CNNs for behaviour recognition',
        'OpenCV',
        'TensorRT and ONNX',
        'Edge deployment',
        'Model evaluation',
        'Docker',
        'Linux',
      ],
      de: [
        'Python',
        'PyTorch und TensorFlow',
        'Objekterkennung mit YOLO',
        'Multi-Object-Tracking mit DeepSORT',
        'Personen-Re-Identifikation',
        '3D-CNNs zur Verhaltenserkennung',
        'OpenCV',
        'TensorRT und ONNX',
        'Edge-Deployment',
        'Modellevaluation',
        'Docker',
        'Linux',
      ],
    },
  },
  also: [
    {
      label: { en: 'Development', de: 'Entwicklung' },
      value: { en: 'JavaScript, SQL, HTML/CSS, Git', de: 'JavaScript, SQL, HTML/CSS, Git' },
    },
    {
      label: { en: 'Process', de: 'Prozesse' },
      value: {
        en: 'Agile, SDLC and STLC, root cause analysis, scientific documentation',
        de: 'Agile, SDLC und STLC, Root-Cause-Analyse, wissenschaftliche Dokumentation',
      },
    },
  ],
};

/* ------------------------------------------------- featured thesis project */

export const thesis = {
  slug: 'shoplifting-detection',
  title: {
    en: 'Artificial Intelligence-Based Retail Theft Detection through Multi-Object Tracking and Deep Learning-Based Human Behavior Recognition Using 3D Convolutional Neural Networks',
    de: 'KI-basierte Erkennung von Diebstahl im Einzelhandel durch Multi-Object-Tracking und Deep-Learning-basierte Erkennung menschlichen Verhaltens mit 3D-Convolutional-Neural-Networks',
  },
  kicker: {
    en: 'Master’s thesis with Backpunkt Management IT Solutions',
    de: 'Masterarbeit bei Backpunkt Management IT Solutions',
  },
  period: { en: 'August 2026 to December 2026', de: 'August 2026 bis Dezember 2026' },
  summary: {
    en: 'An AI-based video surveillance system that watches store camera feeds, follows each person through the scene and flags behaviour patterns that look like shoplifting, in real time and on edge hardware.',
    de: 'Ein KI-basiertes Videoüberwachungssystem, das die Kamerabilder im Geschäft auswertet, jede Person durch die Szene verfolgt und Verhaltensmuster markiert, die auf Ladendiebstahl hindeuten, in Echtzeit und auf Edge-Hardware.',
  },
  problem: {
    en: [
      'Retail staff cannot watch every camera feed all day, and most theft is noticed only when stock is counted. Recorded video helps after the fact, but it does not help the person standing at the till.',
      'The thesis asks whether a deep learning pipeline can recognise shoplifting behaviour from ordinary surveillance video quickly enough to alert staff while the person is still in the store, and whether it can do so on an edge device rather than a server room.',
    ],
    de: [
      'Das Personal im Geschäft kann nicht den ganzen Tag jede Kamera im Blick behalten, und die meisten Diebstähle fallen erst bei der Inventur auf. Aufzeichnungen helfen im Nachhinein, aber nicht der Person an der Kasse.',
      'Die Arbeit untersucht, ob eine Deep-Learning-Pipeline Ladendiebstahl in gewöhnlichen Überwachungsvideos schnell genug erkennen kann, um das Personal zu alarmieren, solange die Person noch im Geschäft ist, und ob das auf einem Edge-Gerät statt in einem Serverraum möglich ist.',
    ],
  },
  /** The pipeline, in order. Shown as an interactive sequence. */
  pipeline: [
    {
      name: { en: 'Video ingestion', de: 'Videoeingang' },
      tool: { en: 'OpenCV', de: 'OpenCV' },
      detail: {
        en: 'Camera streams are decoded and prepared frame by frame so every later stage receives input at a steady rate.',
        de: 'Kamerastreams werden Bild für Bild dekodiert und aufbereitet, damit jede folgende Stufe ihre Eingaben in gleichmäßigem Takt erhält.',
      },
    },
    {
      name: { en: 'Person detection', de: 'Personenerkennung' },
      tool: { en: 'YOLO', de: 'YOLO' },
      detail: {
        en: 'A YOLO detector finds every person in each frame and returns a bounding box and a confidence score.',
        de: 'Ein YOLO-Detektor findet jede Person im Bild und liefert eine Bounding Box und einen Konfidenzwert.',
      },
    },
    {
      name: { en: 'Multi-object tracking', de: 'Multi-Object-Tracking' },
      tool: { en: 'DeepSORT', de: 'DeepSORT' },
      detail: {
        en: 'DeepSORT links detections across frames, so each person keeps one identity as they move through the store.',
        de: 'DeepSORT verknüpft die Erkennungen über mehrere Bilder hinweg, sodass jede Person ihre Identität behält, während sie sich durch das Geschäft bewegt.',
      },
    },
    {
      name: { en: 'Behaviour recognition', de: 'Verhaltenserkennung' },
      tool: { en: '3D-CNN', de: '3D-CNN' },
      detail: {
        en: 'Short clips of each tracked person go to a 3D convolutional network that classifies the movement pattern over time.',
        de: 'Kurze Clips jeder verfolgten Person gehen an ein 3D-Convolutional-Netz, das das Bewegungsmuster über die Zeit klassifiziert.',
      },
    },
    {
      name: { en: 'Alert', de: 'Alarm' },
      tool: { en: 'Decision logic', de: 'Entscheidungslogik' },
      detail: {
        en: 'When a track is classified as suspicious with enough confidence, the system raises an alert for store staff.',
        de: 'Wird eine Spur mit ausreichender Konfidenz als verdächtig eingestuft, löst das System einen Alarm für das Personal aus.',
      },
    },
  ],
  role: {
    en: [
      'Design and implementation of the computer vision pipeline in Python with OpenCV and TensorFlow/PyTorch.',
      'Multi-object tracking and human behaviour pattern recognition with YOLO, DeepSORT and 3D-CNNs.',
      'Optimisation for real-time inference and edge AI deployment.',
      'Model evaluation, experiments and documentation of the findings for the thesis.',
    ],
    de: [
      'Entwurf und Implementierung der Computer-Vision-Pipeline in Python mit OpenCV und TensorFlow/PyTorch.',
      'Multi-Object-Tracking und Erkennung menschlicher Verhaltensmuster mit YOLO, DeepSORT und 3D-CNNs.',
      'Optimierung für Echtzeit-Inferenz und Edge-AI-Deployment.',
      'Modellevaluation, Experimente und Dokumentation der Ergebnisse für die Masterarbeit.',
    ],
  },
  stack: ['Python', 'OpenCV', 'PyTorch', 'TensorFlow', 'YOLO', 'DeepSORT', '3D-CNN', 'Edge AI'],
  // TODO: add your metrics when the evaluation is finished, for example
  // { label: { en: 'Detection precision', de: 'Präzision der Erkennung' }, value: '0.00' }.
  // While this list is empty the page shows the "in progress" note below.
  results: [] as { label: Loc; value: string }[],
  resultsNote: {
    en: 'The evaluation is in progress. Accuracy, latency and throughput figures will be added here when the thesis is submitted in December 2026.',
    de: 'Die Evaluation läuft noch. Werte zu Genauigkeit, Latenz und Durchsatz folgen hier mit der Abgabe der Arbeit im Dezember 2026.',
  },
};

/* --------------------------------------------------------------- projects */

export const projects: Project[] = [
  {
    slug: 'shoplifting-detection',
    title: { en: 'Real-time shoplifting detection', de: 'Ladendiebstahlerkennung in Echtzeit' },
    outcome: {
      en: 'A detection, tracking and behaviour recognition pipeline for store cameras, optimised for edge deployment.',
      de: 'Eine Pipeline aus Erkennung, Tracking und Verhaltensanalyse für Ladenkameras, optimiert für Edge-Deployment.',
    },
    category: 'aiml',
    tags: {
      en: ['YOLO', 'DeepSORT', '3D-CNN', 'OpenCV', 'PyTorch'],
      de: ['YOLO', 'DeepSORT', '3D-CNN', 'OpenCV', 'PyTorch'],
    },
    github: '', // TODO
    demo: '', // TODO
    caseStudy: '/projects/shoplifting-detection/',
    featured: true,
  },
  {
    slug: 'web-app-test-automation',
    title: { en: 'Test automation for web applications', de: 'Testautomatisierung für Webanwendungen' },
    outcome: {
      en: 'Recurring functional, regression and API scenarios automated with Playwright and Selenium during my QA internship.',
      de: 'Wiederkehrende Funktions-, Regressions- und API-Szenarien, die ich während meines QA-Praktikums mit Playwright und Selenium automatisiert habe.',
    },
    category: 'testing',
    tags: {
      en: ['Playwright', 'Selenium', 'API testing', 'JIRA', 'CI/CD'],
      de: ['Playwright', 'Selenium', 'API-Tests', 'JIRA', 'CI/CD'],
    },
    github: '', // TODO
    demo: '', // TODO
    featured: true,
  },
  {
    slug: 'twitter-road-safety-movement',
    title: { en: 'Social media and the road safety movement', de: 'Soziale Medien und die Bewegung für Verkehrssicherheit' },
    outcome: {
      en: 'A study of how Twitter activity tracked newspaper coverage during a social movement in Bangladesh, published at IEEE ICAIBD 2021.',
      de: 'Eine Studie zum Zusammenhang zwischen Twitter-Aktivität und Zeitungsberichterstattung während einer sozialen Bewegung in Bangladesch, veröffentlicht auf der IEEE ICAIBD 2021.',
    },
    category: 'aiml',
    tags: {
      en: ['Data analysis', 'Social media', 'IEEE publication'],
      de: ['Datenanalyse', 'Soziale Medien', 'IEEE-Veröffentlichung'],
    },
    github: '', // TODO
    demo: 'https://ieeexplore.ieee.org/document/9459042',
    featured: true,
  },
  {
    slug: 'manual-qa-luminous-labs',
    title: { en: 'Manual QA at Luminous Labs', de: 'Manuelle QA bei Luminous Labs' },
    outcome: {
      en: 'Test plans, test cases and QA documentation that kept releases consistent across a year of product work.',
      de: 'Testpläne, Testfälle und QA-Dokumentation, die Releases über ein Jahr Produktentwicklung hinweg konsistent hielten.',
    },
    category: 'testing',
    tags: {
      en: ['Test planning', 'Test case design', 'Documentation'],
      de: ['Testplanung', 'Testfallentwurf', 'Dokumentation'],
    },
    github: '', // TODO
    demo: '', // TODO
  },
  // TODO: add more projects here. Copy one of the blocks above.
];

/* --------------------------------------------------------------- research */

export const research = {
  // TODO: replace with your final abstract. This draft is written from your CV.
  abstract: {
    en: [
      'Shoplifting causes significant losses in retail, and manual monitoring of surveillance video does not scale. This thesis develops an AI-based video surveillance system that detects shoplifting in real time using deep learning and computer vision.',
      'The system detects people with YOLO, follows them across frames with DeepSORT and classifies their behaviour with 3D convolutional neural networks. The pipeline is implemented in Python with OpenCV and TensorFlow/PyTorch and optimised for real-time inference on edge AI hardware. The thesis evaluates model performance through a series of experiments and documents the findings.',
    ],
    de: [
      'Ladendiebstahl verursacht im Einzelhandel erhebliche Verluste, und die manuelle Überwachung von Videoaufnahmen skaliert nicht. Diese Arbeit entwickelt ein KI-basiertes Videoüberwachungssystem, das Ladendiebstahl mithilfe von Deep Learning und Computer Vision in Echtzeit erkennt.',
      'Das System erkennt Personen mit YOLO, verfolgt sie mit DeepSORT über mehrere Bilder hinweg und klassifiziert ihr Verhalten mit 3D-Convolutional-Neural-Networks. Die Pipeline ist in Python mit OpenCV und TensorFlow/PyTorch implementiert und für Echtzeit-Inferenz auf Edge-AI-Hardware optimiert. Die Arbeit evaluiert die Modellleistung in einer Reihe von Experimenten und dokumentiert die Ergebnisse.',
    ],
  },
  // TODO: adjust to the topics your literature review actually covers.
  topics: {
    en: [
      'Real-time object detection with the YOLO family',
      'Multi-object tracking and identity association with DeepSORT',
      'Human action and behaviour recognition with 3D-CNNs',
      'Optimising deep learning models for real-time inference on edge hardware',
      'Evaluation methods for video anomaly and theft detection',
    ],
    de: [
      'Echtzeit-Objekterkennung mit der YOLO-Familie',
      'Multi-Object-Tracking und Identitätszuordnung mit DeepSORT',
      'Erkennung menschlicher Handlungen und Verhaltensweisen mit 3D-CNNs',
      'Optimierung von Deep-Learning-Modellen für Echtzeit-Inferenz auf Edge-Hardware',
      'Evaluationsmethoden für die Anomalie- und Diebstahlerkennung in Videos',
    ],
  },
  publications: [
    {
      // Paper titles stay in their original language.
      title: 'Movement Stimulation through Social Media: The Tweeted Perspective and Road Safety Movement in Bangladesh',
      venue: { en: 'IEEE ICAIBD 2021, pp. 584 to 588', de: 'IEEE ICAIBD 2021, S. 584 bis 588' },
      note: {
        en: 'Based on my bachelor’s thesis on the correlation between Twitter activity and newspaper coverage during a social movement.',
        de: 'Basiert auf meiner Bachelorarbeit über den Zusammenhang zwischen Twitter-Aktivität und Zeitungsberichterstattung während einer sozialen Bewegung.',
      },
      url: 'https://ieeexplore.ieee.org/document/9459042',
    },
  ],
};

/* ------------------------------------------------ experience and education */

export const experience: TimelineItem[] = [
  {
    period: { en: 'Aug 2026 to present', de: 'Aug. 2026 bis heute' },
    title: {
      en: 'Master’s Thesis Researcher, Computer Vision and Machine Learning',
      de: 'Masterand, Computer Vision und Machine Learning',
    },
    place: 'Backpunkt Management IT Solutions',
    location: { en: 'Mülheim an der Ruhr, Germany', de: 'Mülheim an der Ruhr, Deutschland' },
    points: {
      en: [
        'Developing an AI-based video surveillance system for real-time shoplifting detection.',
        'Implementing multi-object tracking and behaviour pattern recognition with YOLO, DeepSORT and 3D-CNNs.',
        'Optimising the pipeline for real-time inference and edge AI deployment.',
      ],
      de: [
        'Entwicklung eines KI-basierten Videoüberwachungssystems zur Echtzeit-Erkennung von Ladendiebstahl.',
        'Implementierung von Multi-Object-Tracking und Verhaltensmustererkennung mit YOLO, DeepSORT und 3D-CNNs.',
        'Optimierung der Pipeline für Echtzeit-Inferenz und Edge-AI-Deployment.',
      ],
    },
  },
  {
    period: { en: 'Feb 2026 to Jul 2026', de: 'Feb. 2026 bis Juli 2026' },
    title: { en: 'QA Intern', de: 'QA-Praktikant' },
    place: 'Backpunkt Management IT Solutions',
    location: { en: 'Mülheim an der Ruhr, Germany', de: 'Mülheim an der Ruhr, Deutschland' },
    points: {
      en: [
        'Developed and executed manual and automated test cases (functional, regression, API) for web applications.',
        'Automated recurring scenarios with Playwright and Selenium; tracked and analysed defects in JIRA.',
        'Validated software requirements and contributed to CI/CD-based testing processes.',
      ],
      de: [
        'Entwicklung und Ausführung manueller und automatisierter Testfälle (Funktions-, Regressions- und API-Tests) für Webanwendungen.',
        'Automatisierung wiederkehrender Szenarien mit Playwright und Selenium; Erfassung und Analyse von Defekten in JIRA.',
        'Validierung von Softwareanforderungen und Mitarbeit an CI/CD-basierten Testprozessen.',
      ],
    },
  },
  {
    period: { en: 'Jan 2022 to Jan 2026', de: 'Jan. 2022 bis Jan. 2026' },
    title: { en: 'Working Student, Intralogistics', de: 'Werkstudent, Intralogistik' },
    place: 'Mülheimer Handel Haustechnik GmbH & Co. KG',
    location: { en: 'Mülheim an der Ruhr, Germany', de: 'Mülheim an der Ruhr, Deutschland' },
    points: {
      en: ['Verified order accuracy and picking in SAP (ProStore), with systematic error detection before dispatch.'],
      de: ['Prüfung der Auftragsgenauigkeit und Kommissionierung in SAP (ProStore) mit systematischer Fehlererkennung vor dem Versand.'],
    },
  },
  {
    period: { en: 'Jan 2021 to Dec 2021', de: 'Jan. 2021 bis Dez. 2021' },
    title: { en: 'Working Student, Goods Logistics', de: 'Werkstudent, Warenlogistik' },
    place: 'Ballsportdirekt.de GmbH & Co. KG',
    location: { en: 'Kamp-Lintfort, Germany', de: 'Kamp-Lintfort, Deutschland' },
    points: {
      en: ['Quality-checked incoming goods and shipments in ZeyOS and BITFLOW; tracked shipments through the DHL business portal.'],
      de: ['Qualitätsprüfung von Wareneingängen und Sendungen in ZeyOS und BITFLOW; Sendungsverfolgung über das DHL-Geschäftskundenportal.'],
    },
  },
  {
    period: { en: 'Jan 2019 to Mar 2020', de: 'Jan. 2019 bis März 2020' },
    title: { en: 'Software Engineer (QA)', de: 'Software Engineer (QA)' },
    place: 'Luminous Labs',
    location: { en: 'Dhaka, Bangladesh', de: 'Dhaka, Bangladesch' },
    points: {
      en: [
        'Designed and executed manual test cases to validate functionality, requirements and quality.',
        'Contributed to test planning, test design and review sessions to improve coverage and reduce risk.',
        'Maintained test documentation and quality standards.',
      ],
      de: [
        'Entwurf und Ausführung manueller Testfälle zur Validierung von Funktionalität, Anforderungen und Qualität.',
        'Mitarbeit an Testplanung, Testdesign und Reviews zur Verbesserung der Testabdeckung und Risikominimierung.',
        'Pflege der Testdokumentation und der Qualitätsstandards.',
      ],
    },
  },
];

export const education: TimelineItem[] = [
  {
    period: { en: 'Apr 2020 to Dec 2026', de: 'Apr. 2020 bis Dez. 2026' },
    title: {
      en: 'MSc Information Engineering and Computer Science',
      de: 'M.Sc. Information Engineering and Computer Science',
    },
    place: 'Hochschule Rhein-Waal',
    location: { en: 'Kamp-Lintfort, Germany', de: 'Kamp-Lintfort, Deutschland' },
    points: {
      en: ['Focus: advanced software development, data mining, data analysis and information engineering, system simulation.'],
      de: ['Schwerpunkte: Advanced Software Development, Data Mining, Datenanalyse und Information Engineering, Systemsimulation.'],
    },
  },
  {
    period: { en: 'Dec 2014 to Feb 2019', de: 'Dez. 2014 bis Feb. 2019' },
    title: { en: 'BSc Software Engineering', de: 'B.Sc. Software Engineering' },
    place: 'Daffodil International University',
    location: { en: 'Dhaka, Bangladesh', de: 'Dhaka, Bangladesch' },
    points: {
      en: [
        'Focus: software quality assurance and testing, requirements analysis, database management, artificial intelligence.',
        'Bachelor’s thesis published at IEEE ICAIBD 2021.',
      ],
      de: [
        'Schwerpunkte: Softwarequalitätssicherung und Testen, Anforderungsanalyse, Datenbankmanagement, künstliche Intelligenz.',
        'Bachelorarbeit veröffentlicht auf der IEEE ICAIBD 2021.',
      ],
    },
  },
  {
    period: { en: '2013', de: '2013' },
    title: {
      en: 'HSC (Higher Secondary Certificate), Science',
      de: 'HSC (Higher Secondary Certificate), naturwissenschaftlicher Zweig',
    },
    place: 'Ispahani Public School and College',
    location: { en: 'Cumilla Cantonment, Cumilla, Bangladesh', de: 'Cumilla Cantonment, Cumilla, Bangladesch' },
    points: { en: [], de: [] },
  },
  {
    period: { en: '2011', de: '2011' },
    title: {
      en: 'SSC (Secondary School Certificate), Science',
      de: 'SSC (Secondary School Certificate), naturwissenschaftlicher Zweig',
    },
    place: 'Ispahani Public School and College',
    location: { en: 'Cumilla Cantonment, Cumilla, Bangladesh', de: 'Cumilla Cantonment, Cumilla, Bangladesch' },
    points: { en: [], de: [] },
  },
];

/** Certificate names are kept as issued. */
export const certifications = [
  'ISTQB Certified Tester, Foundation Level (CTFL 4.0)',
  'Agile Testing',
  'telc Deutsch B1 (Zertifikat Deutsch)',
];

/* ---------------------------------------------------------------- creative */

export const creative = {
  intro: {
    en: [
      'A tester has to explain a defect so clearly that someone else can fix it, and a researcher has to make a method understandable to people outside the field. Writing and performing stories is where I practise both.',
      'It is also where I try out generative AI tools on real creative work, from script to finished video.',
    ],
    de: [
      'Ein Tester muss einen Fehler so klar beschreiben, dass jemand anderes ihn beheben kann, und ein Forscher muss eine Methode auch für Fachfremde verständlich machen. Geschichten zu schreiben und vorzutragen ist mein Training für beides.',
      'Hier probiere ich auch generative KI-Werkzeuge an echter kreativer Arbeit aus, vom Drehbuch bis zum fertigen Video.',
    ],
  },
  credits: {
    en: [
      'Co-author of the Bengali novel Hrid Majhare Rakhibo (Palalik Sourabh, Dhaka, 2020)',
      'Member of Düsseldorf Creative Writers since 2021',
    ],
    de: [
      'Mitautor des bengalischen Romans Hrid Majhare Rakhibo (Palalik Sourabh, Dhaka, 2020)',
      'Mitglied der Düsseldorf Creative Writers seit 2021',
    ],
  },
};

export const recitations: Recitation[] = [
  {
    // TODO: sample entry. Replace with a real recording.
    title: { en: 'Sample recitation', de: 'Beispielrezitation' },
    author: { en: 'Name of the poet', de: 'Name des Dichters' },
    language: { en: 'Bengali', de: 'Bengalisch' },
    duration: '0:00',
    embed: { provider: 'youtube', id: '' },
    transcriptUrl: '',
    sample: true,
  },
];

export const videos: Video[] = [
  {
    slug: 'the-lonely-guitar',
    title: { en: 'The Lonely Guitar', de: 'Die einsame Gitarre' },
    duration: '3:00',
    // Optional: name the tools you used, e.g. { en: '…', de: '…' }.
    tools: { en: '', de: '' },
    embed: {
      provider: 'file',
      id: '/videos/the-lonely-guitar.mp4',
      poster: '/videos/the-lonely-guitar-poster.jpg',
    },
    captions: false,
    featured: true,
    description: {
      en: [
        'No one knows how many leaves have fallen this year, not even the tree itself. But each fallen leaf knows that it has fallen, that it will never come back in the summer. It knows its journey with the tree has finished. Soon, it will meet the soil. However, a new bud will come, carrying no memory of the leaf that once lived there.',
        'Therefore, a lonely guitar is playing the saddest melody. Perhaps that’s what farewell sounds like, a quiet ache hidden beneath the beauty of letting go. No promises of return, no certainty of being remembered, just the bittersweet acceptance that some things are meant to leave, even when a part of us wishes they could stay forever.',
      ],
      de: [
        'Niemand weiß, wie viele Blätter in diesem Jahr gefallen sind, nicht einmal der Baum selbst. Doch jedes gefallene Blatt weiß, dass es gefallen ist und dass es im Sommer nie zurückkehren wird. Es weiß, dass seine Reise mit dem Baum zu Ende ist. Bald wird es der Erde begegnen. Und doch wird eine neue Knospe kommen, die keine Erinnerung an das Blatt in sich trägt, das einst dort lebte.',
        'Darum spielt eine einsame Gitarre die traurigste Melodie. Vielleicht klingt so ein Abschied: ein leiser Schmerz, verborgen unter der Schönheit des Loslassens. Kein Versprechen einer Rückkehr, keine Gewissheit, in Erinnerung zu bleiben, nur das bittersüße Annehmen, dass manche Dinge gehen müssen, auch wenn ein Teil von uns sich wünscht, sie könnten für immer bleiben.',
      ],
    },
  },
];

export const storytelling: NarratedStory[] = [
  {
    slug: 'a-journey-by-rickshaw',
    title: { en: 'A Journey by Rickshaw', de: 'Eine Reise mit der Rikscha' },
    originalTitle: 'এ জার্নি বাই রিকশা',
    originalLanguage: 'bn',
    duration: '6:50',
    embed: {
      provider: 'file',
      id: '/videos/a-journey-by-rickshaw.mp4',
      poster: '/videos/a-journey-by-rickshaw-poster.jpg',
    },
    narration: {
      en: 'Narrated in Bangla, with Bangla captions',
      de: 'Auf Bangla erzählt, mit bengalischen Untertiteln',
    },
    written: '2021-07-06',
    credit: {
      en: 'Story, voice and video concept: Alamgir Jony',
      de: 'Geschichte, Stimme und Videokonzept: Alamgir Jony',
    },
    author: 'Md Alamgir Hossain',
    cover: {
      front: '/books/a-journey-by-rickshaw-front.jpg',
      back: '/books/a-journey-by-rickshaw-back.jpg',
    },
  },
];
