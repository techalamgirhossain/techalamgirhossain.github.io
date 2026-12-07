/**
 * Publications. Metadata checked against IEEE Xplore (document 9459042),
 * the DOI record cited by later papers, and Daffodil International
 * University's research listing. The summary is written for this site; the
 * publisher's abstract is not reproduced.
 */
import type { Publication } from '@/lib/content/types';

export const publications: Publication[] = [
  {
    slug: 'movement-stimulation-through-social-media',
    title: 'Movement Stimulation through Social Media: The Tweeted Perspective and Road Safety Movement in Bangladesh',
    authors: [
      { name: 'Afsana Begum' },
      { name: 'Md. Alamgir Hossain', self: true },
      { name: 'A. U. M. Tuhin' },
      { name: 'Md. Fakrul Abedin Bhuiyan' },
    ],
    year: 2021,
    month: 5,
    type: 'conference-paper',
    venue: '2021 4th International Conference on Artificial Intelligence and Big Data (ICAIBD)',
    venueShort: 'IEEE ICAIBD 2021',
    conferenceDates: '28–31 May 2021',
    conferenceLocation: 'Chengdu, China',
    publisher: 'IEEE',
    pages: '584–588',
    doi: '10.1109/ICAIBD51990.2021.9459042',
    url: 'https://ieeexplore.ieee.org/document/9459042',
    keywords: [
      'Twitter data analysis',
      'Road safety movement',
      'Bangladesh',
      'Hashtags',
      'Social media impact',
    ],
    summary: {
      en: [
        'In 2018, students across Bangladesh protested for road safety, and much of the mobilisation ran through social media. The paper asks how activity on Twitter related to what happened on the ground.',
        'It treats front-page coverage in national and international newspapers as a record of the street protests and compares it with hashtag activity on Twitter collected through a social media monitoring tool.',
      ],
      de: [
        '2018 protestierten Studierende in ganz Bangladesch für mehr Verkehrssicherheit, und ein großer Teil der Mobilisierung lief über soziale Medien. Die Arbeit untersucht, wie die Aktivität auf Twitter mit dem Geschehen auf der Straße zusammenhing.',
        'Sie nutzt die Titelseiten nationaler und internationaler Zeitungen als Abbild der Proteste und vergleicht sie mit der Hashtag-Aktivität auf Twitter, die mit einem Social-Media-Monitoring-Werkzeug erfasst wurde.',
      ],
    },
    contribution: {
      en: [
        'A comparison of two data sources for one social movement: newspaper front pages as the record of the ground protest, and Twitter hashtags as the record of online activity.',
        'Based on my bachelor’s thesis at Daffodil International University.',
      ],
      de: [
        'Ein Vergleich zweier Datenquellen zu einer sozialen Bewegung: Zeitungstitelseiten als Abbild des Protests auf der Straße und Twitter-Hashtags als Abbild der Online-Aktivität.',
        'Basiert auf meiner Bachelorarbeit an der Daffodil International University.',
      ],
    },
    basedOn: {
      en: 'Bachelor’s thesis, Daffodil International University',
      de: 'Bachelorarbeit, Daffodil International University',
    },
  },
];
