/**
 * Technical competency matrix. No percentages or self-ratings: each skill
 * says where it was applied.
 *
 *   professional  used in a paid role (see content/experience)
 *   academic      used in the thesis, the IEEE paper or coursework
 *   developing    being learned now; not yet applied in a project
 *
 * A skill without a context was listed on the previous site without saying
 * where it was used; it is shown without a label until that is confirmed.
 */
import type { SkillGroup } from '@/lib/content/types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'qa',
    title: { en: 'Software quality assurance', de: 'Software-Qualitätssicherung' },
    accent: 'qa',
    skills: [
      { name: { en: 'Test planning', de: 'Testplanung' }, context: 'professional', projects: ['manual-qa-luminous-labs'] },
      { name: { en: 'Test case design', de: 'Testfallentwurf' }, context: 'professional', projects: ['manual-qa-luminous-labs', 'web-app-test-automation'] },
      { name: { en: 'Functional testing', de: 'Funktionstests' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'Regression testing', de: 'Regressionstests' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'Exploratory testing', de: 'Exploratives Testen' } },
      { name: { en: 'Requirements validation', de: 'Anforderungsvalidierung' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'Defect management in JIRA', de: 'Defektmanagement in JIRA' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'Test management in TestRail', de: 'Testmanagement in TestRail' } },
      { name: { en: 'Performance testing', de: 'Performancetests' } },
    ],
  },
  {
    id: 'automation',
    title: { en: 'Test automation', de: 'Testautomatisierung' },
    accent: 'qa',
    skills: [
      { name: { en: 'Playwright', de: 'Playwright' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'Selenium', de: 'Selenium' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'API testing', de: 'API-Tests' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'Postman', de: 'Postman' } },
      { name: { en: 'CI/CD-based test processes', de: 'CI/CD-basierte Testprozesse' }, context: 'professional', projects: ['web-app-test-automation'] },
      { name: { en: 'JavaScript', de: 'JavaScript' } },
    ],
  },
  {
    id: 'ai',
    title: { en: 'Artificial intelligence', de: 'Künstliche Intelligenz' },
    accent: 'ai',
    skills: [
      { name: { en: 'Python', de: 'Python' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'PyTorch', de: 'PyTorch' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'TensorFlow', de: 'TensorFlow' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Deep learning', de: 'Deep Learning' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Model evaluation', de: 'Modellevaluation' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Edge deployment (TensorRT, ONNX)', de: 'Edge-Deployment (TensorRT, ONNX)' }, context: 'academic', projects: ['shoplifting-detection'] },
    ],
  },
  {
    id: 'vision',
    title: { en: 'Computer vision', de: 'Computer Vision' },
    accent: 'ai',
    skills: [
      { name: { en: 'YOLO object detection', de: 'Objekterkennung mit YOLO' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Multi-object tracking (DeepSORT)', de: 'Multi-Object-Tracking (DeepSORT)' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Person re-identification', de: 'Personen-Re-Identifikation' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Behaviour recognition with 3D-CNNs', de: 'Verhaltenserkennung mit 3D-CNNs' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'OpenCV', de: 'OpenCV' }, context: 'academic', projects: ['shoplifting-detection'] },
    ],
  },
  {
    id: 'devops',
    title: { en: 'Development and tools', de: 'Entwicklung und Werkzeuge' },
    accent: 'qa',
    skills: [
      { name: { en: 'Git', de: 'Git' } },
      { name: { en: 'SQL', de: 'SQL' } },
      { name: { en: 'HTML and CSS', de: 'HTML und CSS' } },
      { name: { en: 'Docker', de: 'Docker' } },
      { name: { en: 'Linux', de: 'Linux' } },
      { name: { en: 'SAP (ProStore)', de: 'SAP (ProStore)' }, context: 'professional' },
    ],
  },
  {
    id: 'research',
    title: { en: 'Scientific research', de: 'Wissenschaftliches Arbeiten' },
    accent: 'research',
    skills: [
      { name: { en: 'Literature review', de: 'Literaturrecherche' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Experimental design', de: 'Versuchsplanung' }, context: 'academic', projects: ['shoplifting-detection'] },
      { name: { en: 'Data analysis', de: 'Datenanalyse' }, context: 'academic', projects: ['movement-stimulation-through-social-media'] },
      { name: { en: 'Academic writing and publication', de: 'Wissenschaftliches Schreiben und Publizieren' }, context: 'academic', projects: ['movement-stimulation-through-social-media'] },
      { name: { en: 'Root cause analysis', de: 'Root-Cause-Analyse' } },
      { name: { en: 'Agile, SDLC and STLC', de: 'Agile, SDLC und STLC' } },
    ],
  },
];
