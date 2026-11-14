/**
 * ALL STRUCTURED SITE CONTENT LIVES IN THIS FILE.
 *
 * Edit this file to update the site. You never need to touch the components.
 * Stories are the one exception: each story is a Markdown file in
 * content/stories/ (see the README).
 *
 * Anything marked TODO is a placeholder or an empty value waiting for your
 * real details. Empty strings ('') are safe: the site hides a link, button or
 * player until its value is filled in.
 */

/* ------------------------------------------------------------------ types */

export type Category = 'testing' | 'aiml';

export interface Project {
  slug: string;
  title: string;
  /** One line: what came out of it. */
  outcome: string;
  category: Category;
  tags: string[];
  /** Leave empty to hide the link. */
  github: string;
  demo: string;
  /** Internal page for a full case study, e.g. '/projects/shoplifting-detection/'. */
  caseStudy?: string;
  /** Show on the home page. */
  featured?: boolean;
}

export interface Embed {
  provider: 'youtube' | 'vimeo';
  /** The video ID only, e.g. 'dQw4w9WgXcQ' for YouTube. Empty = "coming soon". */
  id: string;
}

export interface Recitation {
  title: string;
  /** Author of the piece being recited. */
  author: string;
  language: string;
  duration: string;
  embed: Embed;
  /** Optional link to a transcript or the text of the piece. */
  transcriptUrl: string;
  /** true marks the entry as a sample on the site. Remove when real. */
  sample?: boolean;
}

export interface Video {
  title: string;
  duration: string;
  /** One line on the tools used to make it. */
  tools: string;
  embed: Embed;
  /** Whether the video has captions. */
  captions: boolean;
  sample?: boolean;
}

export interface TimelineItem {
  period: string;
  title: string;
  place: string;
  location: string;
  points: string[];
}

/* ------------------------------------------------------------ site basics */

export const site = {
  name: 'Md Alamgir Hossain',
  shortName: 'Alamgir Hossain',
  role: 'Software tester and computer vision researcher',
  // Live address. Change it if you move to a custom domain. Used for the sitemap,
  // canonical URLs and Open Graph tags.
  url: 'https://techalamgirhossain.github.io',
  description:
    'Portfolio of Md Alamgir Hossain, an ISTQB certified software tester and computer vision researcher in Essen, Germany. Test automation, API testing and real-time shoplifting detection with deep learning.',
  location: 'Essen, Germany',
  photo: '/images/alamgir.webp',
  photoFallback: '/images/alamgir.jpg',
  photoAlt: 'Portrait of Md Alamgir Hossain in a white shirt',
  // TODO: put your CV at public/cv.pdf and set this to '/cv.pdf'.
  // While empty, the "Download CV" button is hidden.
  cvUrl: '',
};

export const contact = {
  email: 'alamgir.hsrw@gmail.com',
  linkedin: 'https://www.linkedin.com/in/techalamgirhossain',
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
  summary: [
    'I test software for a living and build computer vision systems for my master’s thesis: a real-time shoplifting detection pipeline with YOLO, DeepSORT and 3D-CNNs.',
    'ISTQB certified, experienced in manual, API and automated testing with Playwright and Selenium, and published at an IEEE conference.',
  ],
  portraitCaption: 'Detected: one tester, confidence 0.99.',
  facts: [
    { label: 'Certification', value: 'ISTQB Certified Tester, Foundation Level 4.0' },
    { label: 'Thesis', value: 'Real-time shoplifting detection with YOLO, DeepSORT and 3D-CNNs' },
    { label: 'Publication', value: 'IEEE ICAIBD 2021' },
    { label: 'Languages', value: 'Bengali (native), English C1, German B2' },
  ],
};

/* ------------------------------------------------------------------ about */

export const about = {
  bio: [
    'I started as a QA engineer in Dhaka, writing and running the test cases that decide whether a release is ready. In Germany I added test automation with Playwright and Selenium, API testing, and CI/CD-based test processes during a QA internship at Backpunkt Management IT Solutions.',
    'My master’s thesis at the same company takes me into computer vision: an AI-based video surveillance system that detects shoplifting in real time, built with YOLO, DeepSORT and 3D-CNNs and optimised for edge deployment.',
    'I also write fiction. A co-authored Bengali novel was published in 2020, and the habit of imagining how a story could go wrong turns out to be useful for test design.',
  ],
  lookingFor: [
    { label: 'Roles', value: 'QA and test automation engineer, or computer vision and machine learning engineer' },
    { label: 'Location', value: 'Essen and the Ruhr area, remote or hybrid across Germany' },
    { label: 'Availability', value: 'Full-time from January 2027, after completing my master’s degree' },
    { label: 'Work permit', value: 'Valid work permit in Germany' },
  ],
};

/* ----------------------------------------------------------------- skills */

export const skills = {
  testing: {
    title: 'Testing',
    items: [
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
  },
  aiml: {
    title: 'AI/ML and computer vision',
    // TODO: this list follows your brief. Remove anything you would not want
    // to be asked about in an interview.
    items: [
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
  },
  also: [
    { label: 'Development', value: 'JavaScript, SQL, HTML/CSS, Git' },
    { label: 'Process', value: 'Agile, SDLC and STLC, root cause analysis, scientific documentation' },
  ],
};

/* ------------------------------------------------- featured thesis project */

export const thesis = {
  slug: 'shoplifting-detection',
  title: 'Real-time shoplifting detection with computer vision',
  kicker: 'Master’s thesis with Backpunkt Management IT Solutions',
  period: 'August 2026 to December 2026',
  summary:
    'An AI-based video surveillance system that watches store camera feeds, follows each person through the scene and flags behaviour patterns that look like shoplifting, in real time and on edge hardware.',
  problem: [
    'Retail staff cannot watch every camera feed all day, and most theft is noticed only when stock is counted. Recorded video helps after the fact, but it does not help the person standing at the till.',
    'The thesis asks whether a deep learning pipeline can recognise shoplifting behaviour from ordinary surveillance video quickly enough to alert staff while the person is still in the store, and whether it can do so on an edge device rather than a server room.',
  ],
  /** The pipeline, in order. Shown as an interactive sequence. */
  pipeline: [
    {
      name: 'Video ingestion',
      tool: 'OpenCV',
      detail: 'Camera streams are decoded and prepared frame by frame so every later stage receives input at a steady rate.',
    },
    {
      name: 'Person detection',
      tool: 'YOLO',
      detail: 'A YOLO detector finds every person in each frame and returns a bounding box and a confidence score.',
    },
    {
      name: 'Multi-object tracking',
      tool: 'DeepSORT',
      detail: 'DeepSORT links detections across frames, so each person keeps one identity as they move through the store.',
    },
    {
      name: 'Behaviour recognition',
      tool: '3D-CNN',
      detail: 'Short clips of each tracked person go to a 3D convolutional network that classifies the movement pattern over time.',
    },
    {
      name: 'Alert',
      tool: 'Decision logic',
      detail: 'When a track is classified as suspicious with enough confidence, the system raises an alert for store staff.',
    },
  ],
  role: [
    'Design and implementation of the computer vision pipeline in Python with OpenCV and TensorFlow/PyTorch.',
    'Multi-object tracking and human behaviour pattern recognition with YOLO, DeepSORT and 3D-CNNs.',
    'Optimisation for real-time inference and edge AI deployment.',
    'Model evaluation, experiments and documentation of the findings for the thesis.',
  ],
  stack: ['Python', 'OpenCV', 'PyTorch', 'TensorFlow', 'YOLO', 'DeepSORT', '3D-CNN', 'Edge AI'],
  // TODO: add your metrics when the evaluation is finished, for example
  // { label: 'Detection precision', value: '0.00' }. While this list is empty
  // the page shows the "in progress" note below instead.
  results: [] as { label: string; value: string }[],
  resultsNote:
    'The evaluation is in progress. Accuracy, latency and throughput figures will be added here when the thesis is submitted in December 2026.',
};

/* --------------------------------------------------------------- projects */

export const projects: Project[] = [
  {
    slug: 'shoplifting-detection',
    title: 'Real-time shoplifting detection',
    outcome: 'A detection, tracking and behaviour recognition pipeline for store cameras, optimised for edge deployment.',
    category: 'aiml',
    tags: ['YOLO', 'DeepSORT', '3D-CNN', 'OpenCV', 'PyTorch'],
    github: '', // TODO
    demo: '', // TODO
    caseStudy: '/projects/shoplifting-detection/',
    featured: true,
  },
  {
    slug: 'web-app-test-automation',
    title: 'Test automation for web applications',
    outcome: 'Recurring functional, regression and API scenarios automated with Playwright and Selenium during my QA internship.',
    category: 'testing',
    tags: ['Playwright', 'Selenium', 'API testing', 'JIRA', 'CI/CD'],
    github: '', // TODO
    demo: '', // TODO
    featured: true,
  },
  {
    slug: 'twitter-road-safety-movement',
    title: 'Social media and the road safety movement',
    outcome: 'A study of how Twitter activity tracked newspaper coverage during a social movement in Bangladesh, published at IEEE ICAIBD 2021.',
    category: 'aiml',
    tags: ['Data analysis', 'Social media', 'IEEE publication'],
    github: '', // TODO
    demo: 'https://doi.org/10.1109/ICAIBD51990.2021.9459042',
    featured: true,
  },
  {
    slug: 'manual-qa-luminous-labs',
    title: 'Manual QA at Luminous Labs',
    outcome: 'Test plans, test cases and QA documentation that kept releases consistent across a year of product work.',
    category: 'testing',
    tags: ['Test planning', 'Test case design', 'Documentation'],
    github: '', // TODO
    demo: '', // TODO
  },
  // TODO: add more projects here. Copy one of the blocks above.
];

/* --------------------------------------------------------------- research */

export const research = {
  // TODO: replace with your final abstract. This draft is written from your CV.
  abstract: [
    'Shoplifting causes significant losses in retail, and manual monitoring of surveillance video does not scale. This thesis develops an AI-based video surveillance system that detects shoplifting in real time using deep learning and computer vision.',
    'The system detects people with YOLO, follows them across frames with DeepSORT and classifies their behaviour with 3D convolutional neural networks. The pipeline is implemented in Python with OpenCV and TensorFlow/PyTorch and optimised for real-time inference on edge AI hardware. The thesis evaluates model performance through a series of experiments and documents the findings.',
  ],
  // TODO: adjust to the topics your literature review actually covers.
  topics: [
    'Real-time object detection with the YOLO family',
    'Multi-object tracking and identity association with DeepSORT',
    'Human action and behaviour recognition with 3D-CNNs',
    'Optimising deep learning models for real-time inference on edge hardware',
    'Evaluation methods for video anomaly and theft detection',
  ],
  publications: [
    {
      title: 'Movement Stimulation through Social Media: The Tweeted Perspective and Road Safety Movement in Bangladesh',
      venue: 'IEEE ICAIBD 2021, pp. 584 to 588',
      note: 'Based on my bachelor’s thesis on the correlation between Twitter activity and newspaper coverage during a social movement.',
      url: 'https://doi.org/10.1109/ICAIBD51990.2021.9459042',
    },
  ],
};

/* ------------------------------------------------ experience and education */

export const experience: TimelineItem[] = [
  {
    period: 'Aug 2026 to present',
    title: 'Master’s thesis researcher, computer vision and machine learning',
    place: 'Backpunkt Management IT Solutions',
    location: 'Mülheim an der Ruhr, Germany',
    points: [
      'Developing an AI-based video surveillance system for real-time shoplifting detection.',
      'Implementing multi-object tracking and behaviour pattern recognition with YOLO, DeepSORT and 3D-CNNs.',
      'Optimising the pipeline for real-time inference and edge AI deployment.',
    ],
  },
  {
    period: 'Feb 2026 to Jul 2026',
    title: 'QA intern',
    place: 'Backpunkt Management IT Solutions',
    location: 'Mülheim an der Ruhr, Germany',
    points: [
      'Developed and executed manual and automated test cases (functional, regression, API) for web applications.',
      'Automated recurring scenarios with Playwright and Selenium; tracked and analysed defects in JIRA.',
      'Validated software requirements and contributed to CI/CD-based testing processes.',
    ],
  },
  {
    period: 'Jan 2022 to Jan 2026',
    title: 'Working student, intralogistics',
    place: 'Mülheimer Handel Haustechnik GmbH & Co. KG',
    location: 'Mülheim an der Ruhr, Germany',
    points: ['Verified order accuracy and picking in SAP (ProStore), with systematic error detection before dispatch.'],
  },
  {
    period: 'Jan 2021 to Dec 2021',
    title: 'Working student, goods logistics',
    place: 'Ballsportdirekt.de GmbH & Co. KG',
    location: 'Kamp-Lintfort, Germany',
    points: ['Quality-checked incoming goods and shipments in ZeyOS and BITFLOW; tracked shipments through the DHL business portal.'],
  },
  {
    period: 'Jan 2019 to Mar 2020',
    title: 'Software engineer (QA)',
    place: 'Luminous Labs',
    location: 'Dhaka, Bangladesh',
    points: [
      'Designed and executed manual test cases to validate functionality, requirements and quality.',
      'Contributed to test planning, test design and review sessions to improve coverage and reduce risk.',
      'Maintained test documentation and quality standards.',
    ],
  },
];

export const education: TimelineItem[] = [
  {
    period: 'Apr 2020 to Dec 2026',
    title: 'MSc Information Engineering and Computer Science',
    place: 'Hochschule Rhein-Waal',
    location: 'Kamp-Lintfort, Germany',
    points: ['Focus: advanced software development, data mining, data analysis and information engineering, system simulation.'],
  },
  {
    period: 'Dec 2014 to Feb 2019',
    title: 'BSc Software Engineering',
    place: 'Daffodil International University',
    location: 'Dhaka, Bangladesh',
    points: [
      'Focus: software quality assurance and testing, requirements analysis, database management, artificial intelligence.',
      'Bachelor’s thesis published at IEEE ICAIBD 2021.',
    ],
  },
];

export const certifications = [
  'ISTQB Certified Tester, Foundation Level (CTFL 4.0)',
  'Agile Testing',
  'telc Deutsch B1',
];

/* ---------------------------------------------------------------- creative */

export const creative = {
  intro: [
    'A tester has to explain a defect so clearly that someone else can fix it, and a researcher has to make a method understandable to people outside the field. Writing and performing stories is where I practise both.',
    'It is also where I try out generative AI tools on real creative work, from script to finished video.',
  ],
  credits: [
    'Co-author of the Bengali novel Hrid Majhare Rakhibo (Palalik Sourabh, Dhaka, 2020)',
    'Member of Düsseldorf Creative Writers since 2021',
  ],
};

export const recitations: Recitation[] = [
  {
    // TODO: sample entry. Replace with a real recording.
    title: 'Sample recitation',
    author: 'Name of the poet',
    language: 'Bengali',
    duration: '0:00',
    embed: { provider: 'youtube', id: '' },
    transcriptUrl: '',
    sample: true,
  },
];

export const videos: Video[] = [
  {
    // TODO: sample entry. Replace with a real video.
    title: 'Sample animated story',
    duration: '0:00',
    tools: 'List the tools here, for example the image, voice and editing tools you used.',
    embed: { provider: 'youtube', id: '' },
    captions: false,
    sample: true,
  },
];
