/**
 * Career entries, newest first. Wording is tightened from the previous site;
 * no outcomes or numbers were added. Add verified achievements to
 * `achievements` only when you can back them up in an interview.
 */
import type { ExperienceEntry } from '@/lib/content/types';

export const experience: ExperienceEntry[] = [
  {
    id: 'backpunkt-thesis',
    role: {
      en: 'Master’s Thesis Researcher, Computer Vision and Machine Learning',
      de: 'Masterand, Computer Vision und Machine Learning',
    },
    organization: 'Backpunkt Management IT Solutions',
    location: { en: 'Mülheim an der Ruhr, Germany', de: 'Mülheim an der Ruhr, Deutschland' },
    start: '2026-08',
    end: 'present',
    kind: 'research',
    track: 'engineering',
    summary: {
      en: 'Building an AI-based video surveillance system that detects shoplifting behaviour in real time.',
      de: 'Entwicklung eines KI-basierten Videoüberwachungssystems, das Ladendiebstahl in Echtzeit erkennt.',
    },
    responsibilities: {
      en: [
        'Develop the computer vision pipeline in Python with OpenCV and TensorFlow/PyTorch.',
        'Implement multi-object tracking and behaviour pattern recognition with YOLO, DeepSORT and 3D-CNNs.',
        'Optimise the pipeline for real-time inference and edge AI deployment.',
        'Run the model evaluation and document the experiments for the thesis.',
      ],
      de: [
        'Entwicklung der Computer-Vision-Pipeline in Python mit OpenCV und TensorFlow/PyTorch.',
        'Implementierung von Multi-Object-Tracking und Verhaltensmustererkennung mit YOLO, DeepSORT und 3D-CNNs.',
        'Optimierung der Pipeline für Echtzeit-Inferenz und Edge-AI-Deployment.',
        'Durchführung der Modellevaluation und Dokumentation der Experimente für die Masterarbeit.',
      ],
    },
    technologies: ['Python', 'OpenCV', 'PyTorch', 'TensorFlow', 'YOLO', 'DeepSORT', '3D-CNN', 'Edge AI'],
    achievements: { en: [], de: [] },
    relatedProject: 'shoplifting-detection',
  },
  {
    id: 'backpunkt-qa',
    role: { en: 'QA Intern', de: 'QA-Praktikant' },
    organization: 'Backpunkt Management IT Solutions',
    location: { en: 'Mülheim an der Ruhr, Germany', de: 'Mülheim an der Ruhr, Deutschland' },
    start: '2026-02',
    end: '2026-07',
    kind: 'internship',
    track: 'engineering',
    summary: {
      en: 'Manual and automated testing of web applications, from requirements to CI/CD.',
      de: 'Manuelle und automatisierte Tests von Webanwendungen, von den Anforderungen bis zur CI/CD.',
    },
    responsibilities: {
      en: [
        'Developed and executed manual and automated test cases for web applications: functional, regression and API.',
        'Automated recurring scenarios with Playwright and Selenium.',
        'Tracked and analysed defects in JIRA.',
        'Validated software requirements and contributed to CI/CD-based testing processes.',
      ],
      de: [
        'Entwicklung und Ausführung manueller und automatisierter Testfälle für Webanwendungen: Funktions-, Regressions- und API-Tests.',
        'Automatisierung wiederkehrender Szenarien mit Playwright und Selenium.',
        'Erfassung und Analyse von Defekten in JIRA.',
        'Validierung von Softwareanforderungen und Mitarbeit an CI/CD-basierten Testprozessen.',
      ],
    },
    technologies: ['Playwright', 'Selenium', 'API testing', 'JIRA', 'CI/CD'],
    achievements: { en: [], de: [] },
    relatedProject: 'web-app-test-automation',
  },
  {
    id: 'luminous-labs',
    role: { en: 'Software Engineer (QA)', de: 'Software Engineer (QA)' },
    organization: 'Luminous Labs',
    location: { en: 'Dhaka, Bangladesh', de: 'Dhaka, Bangladesch' },
    start: '2019-01',
    end: '2020-03',
    kind: 'employment',
    track: 'engineering',
    summary: {
      en: 'Manual testing, test planning and QA documentation for product releases.',
      de: 'Manuelle Tests, Testplanung und QA-Dokumentation für Produkt-Releases.',
    },
    responsibilities: {
      en: [
        'Designed and executed manual test cases to validate functionality, requirements and quality.',
        'Contributed to test planning, test design and review sessions to improve coverage and reduce risk.',
        'Maintained test documentation and quality standards.',
      ],
      de: [
        'Entwurf und Ausführung manueller Testfälle zur Validierung von Funktionalität, Anforderungen und Qualität.',
        'Mitarbeit an Testplanung, Testdesign und Reviews, um die Testabdeckung zu verbessern und Risiken zu senken.',
        'Pflege der Testdokumentation und der Qualitätsstandards.',
      ],
    },
    technologies: ['Test planning', 'Test case design', 'Manual testing', 'QA documentation'],
    achievements: { en: [], de: [] },
    relatedProject: 'manual-qa-luminous-labs',
  },
  {
    id: 'mhh-intralogistics',
    role: { en: 'Working Student, Intralogistics', de: 'Werkstudent, Intralogistik' },
    organization: 'Mülheimer Handel Haustechnik GmbH & Co. KG',
    location: { en: 'Mülheim an der Ruhr, Germany', de: 'Mülheim an der Ruhr, Deutschland' },
    start: '2022-01',
    end: '2026-01',
    kind: 'working-student',
    track: 'other',
    summary: {
      en: 'Order accuracy checks in SAP before dispatch.',
      de: 'Prüfung der Auftragsgenauigkeit in SAP vor dem Versand.',
    },
    responsibilities: {
      en: ['Verified order accuracy and picking in SAP (ProStore), with systematic error detection before dispatch.'],
      de: ['Prüfung der Auftragsgenauigkeit und Kommissionierung in SAP (ProStore) mit systematischer Fehlererkennung vor dem Versand.'],
    },
    technologies: ['SAP (ProStore)'],
    achievements: { en: [], de: [] },
  },
  {
    id: 'ballsportdirekt',
    role: { en: 'Working Student, Goods Logistics', de: 'Werkstudent, Warenlogistik' },
    organization: 'Ballsportdirekt.de GmbH & Co. KG',
    location: { en: 'Kamp-Lintfort, Germany', de: 'Kamp-Lintfort, Deutschland' },
    start: '2021-01',
    end: '2021-12',
    kind: 'working-student',
    track: 'other',
    summary: {
      en: 'Quality checks on incoming goods and shipments.',
      de: 'Qualitätsprüfung von Wareneingängen und Sendungen.',
    },
    responsibilities: {
      en: ['Quality-checked incoming goods and shipments in ZeyOS and BITFLOW, and tracked shipments through the DHL business portal.'],
      de: ['Qualitätsprüfung von Wareneingängen und Sendungen in ZeyOS und BITFLOW sowie Sendungsverfolgung über das DHL-Geschäftskundenportal.'],
    },
    technologies: ['ZeyOS', 'BITFLOW'],
    achievements: { en: [], de: [] },
  },
];
