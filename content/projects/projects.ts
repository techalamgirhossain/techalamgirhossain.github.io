/**
 * Projects and their case studies.
 *
 * Only projects with `published: true` appear on the site. A case study shows
 * only the sections that have content, so leave out a section rather than
 * filling it with guesses. To add a project, copy content/projects/_template.ts.
 */
import type { Project } from '@/lib/content/types';

export const projects: Project[] = [
  {
    slug: 'shoplifting-detection',
    published: true,
    title: { en: 'AI-Based Retail Theft Detection', de: 'KI-basierte Diebstahlerkennung im Einzelhandel' },
    summary: {
      en: 'A computer vision pipeline that detects people in store camera footage, follows each one through the scene and classifies behaviour that looks like shoplifting, built for real-time use on edge hardware.',
      de: 'Eine Computer-Vision-Pipeline, die Personen in Ladenkamerabildern erkennt, jede durch die Szene verfolgt und Verhalten einstuft, das auf Ladendiebstahl hindeutet, ausgelegt für Echtzeit auf Edge-Hardware.',
    },
    categories: ['artificial-intelligence', 'computer-vision', 'research'],
    status: 'in-progress',
    period: { en: 'Aug 2026 to Dec 2026', de: 'Aug. 2026 bis Dez. 2026' },
    context: {
      en: 'Master’s thesis with Backpunkt Management IT Solutions',
      de: 'Masterarbeit bei Backpunkt Management IT Solutions',
    },
    stack: ['Python', 'OpenCV', 'YOLO', 'DeepSORT', '3D-CNN', 'PyTorch', 'TensorFlow', 'Edge AI'],
    contribution: {
      en: 'Design and implementation of the pipeline, model evaluation and the thesis.',
      de: 'Entwurf und Implementierung der Pipeline, Modellevaluation und die Masterarbeit.',
    },
    layout: 'thesis',
    links: {},
    featured: true,
    visual: 'pipeline',
    sections: [],
  },
  {
    slug: 'web-app-test-automation',
    published: true,
    title: { en: 'Test automation for web applications', de: 'Testautomatisierung für Webanwendungen' },
    summary: {
      en: 'Functional, regression and API scenarios that recur with every release, automated with Playwright and Selenium during my QA internship.',
      de: 'Funktions-, Regressions- und API-Szenarien, die mit jedem Release wiederkehren, automatisiert mit Playwright und Selenium während meines QA-Praktikums.',
    },
    categories: ['quality-assurance', 'test-automation'],
    status: 'completed',
    period: { en: 'Feb 2026 to Jul 2026', de: 'Feb. 2026 bis Juli 2026' },
    context: {
      en: 'QA internship, Backpunkt Management IT Solutions',
      de: 'QA-Praktikum, Backpunkt Management IT Solutions',
    },
    stack: ['Playwright', 'Selenium', 'API testing', 'JIRA', 'CI/CD'],
    contribution: {
      en: 'Test design, manual and automated test execution, defect tracking and requirement validation.',
      de: 'Testdesign, manuelle und automatisierte Testausführung, Defektverfolgung und Anforderungsvalidierung.',
    },
    layout: 'case-study',
    links: {},
    featured: true,
    visual: 'test-run',
    sections: [
      {
        id: 'introduction',
        body: {
          en: [
            'During a six-month QA internship at Backpunkt Management IT Solutions in Mülheim an der Ruhr, I tested the company’s web applications by hand and automated the scenarios that had to be checked again with every release.',
          ],
          de: [
            'Während eines sechsmonatigen QA-Praktikums bei Backpunkt Management IT Solutions in Mülheim an der Ruhr habe ich die Webanwendungen des Unternehmens manuell getestet und die Szenarien automatisiert, die mit jedem Release erneut geprüft werden mussten.',
          ],
        },
      },
      {
        id: 'role',
        points: {
          en: [
            'Developed and executed manual and automated test cases: functional, regression and API.',
            'Automated recurring scenarios with Playwright and Selenium.',
            'Tracked and analysed defects in JIRA.',
            'Validated software requirements and contributed to CI/CD-based testing processes.',
          ],
          de: [
            'Entwicklung und Ausführung manueller und automatisierter Testfälle: Funktions-, Regressions- und API-Tests.',
            'Automatisierung wiederkehrender Szenarien mit Playwright und Selenium.',
            'Erfassung und Analyse von Defekten in JIRA.',
            'Validierung von Softwareanforderungen und Mitarbeit an CI/CD-basierten Testprozessen.',
          ],
        },
      },
      {
        id: 'methodology',
        body: {
          en: [
            'Features were validated against their requirements, and the scenarios that recur with every release were automated with Playwright and Selenium. Three kinds of checks made up the work:',
          ],
          de: [
            'Funktionen wurden gegen ihre Anforderungen validiert, und die Szenarien, die mit jedem Release wiederkehren, wurden mit Playwright und Selenium automatisiert. Die Arbeit bestand aus drei Arten von Prüfungen:',
          ],
        },
        points: {
          en: [
            'Functional tests: does the feature do what the requirement says?',
            'Regression tests: does everything that worked before still work after a change?',
            'API tests: do the interfaces behind the pages return what the pages rely on?',
          ],
          de: [
            'Funktionstests: Tut die Funktion, was die Anforderung beschreibt?',
            'Regressionstests: Funktioniert nach einer Änderung noch alles, was vorher funktioniert hat?',
            'API-Tests: Liefern die Schnittstellen hinter den Seiten, worauf die Seiten angewiesen sind?',
          ],
        },
      },
      {
        id: 'results',
        body: {
          en: ['Recurring functional, regression and API scenarios ran as automated tests with Playwright and Selenium, and defects were tracked through to resolution in JIRA.'],
          de: ['Wiederkehrende Funktions-, Regressions- und API-Szenarien liefen als automatisierte Tests mit Playwright und Selenium, und Defekte wurden in JIRA bis zur Behebung verfolgt.'],
        },
      },
    ],
  },
  {
    slug: 'movement-stimulation-through-social-media',
    published: true,
    title: { en: 'Social media and the road safety movement', de: 'Soziale Medien und die Bewegung für Verkehrssicherheit' },
    summary: {
      en: 'How Twitter hashtag activity related to newspaper coverage of the 2018 road safety protests in Bangladesh. Published at IEEE ICAIBD 2021.',
      de: 'Wie die Hashtag-Aktivität auf Twitter mit der Zeitungsberichterstattung über die Proteste für Verkehrssicherheit 2018 in Bangladesch zusammenhing. Veröffentlicht auf der IEEE ICAIBD 2021.',
    },
    categories: ['research'],
    status: 'published',
    period: { en: 'Published May 2021', de: 'Veröffentlicht im Mai 2021' },
    context: {
      en: 'Bachelor’s thesis, Daffodil International University',
      de: 'Bachelorarbeit, Daffodil International University',
    },
    stack: ['Twitter data analysis', 'Comparative analysis'],
    contribution: {
      en: 'Co-author. The paper is based on my bachelor’s thesis.',
      de: 'Mitautor. Die Arbeit basiert auf meiner Bachelorarbeit.',
    },
    layout: 'publication',
    publication: 'movement-stimulation-through-social-media',
    links: { publication: 'https://ieeexplore.ieee.org/document/9459042' },
    featured: true,
    visual: 'signal',
    sections: [],
  },
  {
    slug: 'manual-qa-luminous-labs',
    published: true,
    title: { en: 'Manual QA at Luminous Labs', de: 'Manuelle QA bei Luminous Labs' },
    summary: {
      en: 'Test plans, test cases and QA documentation that kept releases consistent across more than a year of product work.',
      de: 'Testpläne, Testfälle und QA-Dokumentation, die Releases über mehr als ein Jahr Produktentwicklung hinweg konsistent hielten.',
    },
    categories: ['quality-assurance'],
    status: 'completed',
    period: { en: 'Jan 2019 to Mar 2020', de: 'Jan. 2019 bis März 2020' },
    context: { en: 'Software Engineer (QA), Luminous Labs, Dhaka', de: 'Software Engineer (QA), Luminous Labs, Dhaka' },
    stack: ['Test planning', 'Test case design', 'Manual testing', 'QA documentation'],
    contribution: {
      en: 'Test design and execution, test planning and review sessions, test documentation.',
      de: 'Testdesign und -ausführung, Testplanung und Reviews, Testdokumentation.',
    },
    layout: 'case-study',
    links: {},
    featured: false,
    visual: 'test-plan',
    sections: [
      {
        id: 'introduction',
        body: {
          en: ['My first role in quality assurance, at Luminous Labs in Dhaka. I wrote and ran the manual test cases that decided whether a release was ready.'],
          de: ['Meine erste Stelle in der Qualitätssicherung, bei Luminous Labs in Dhaka. Ich habe die manuellen Testfälle geschrieben und ausgeführt, die entschieden, ob ein Release fertig war.'],
        },
      },
      {
        id: 'role',
        points: {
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
      },
      {
        id: 'results',
        body: {
          en: ['Test plans, test cases and QA documentation that kept releases consistent across more than a year of product work.'],
          de: ['Testpläne, Testfälle und QA-Dokumentation, die Releases über mehr als ein Jahr Produktentwicklung hinweg konsistent hielten.'],
        },
      },
    ],
  },
];
