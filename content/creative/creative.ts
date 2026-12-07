/**
 * Creative Studio by Alamgir. Videos are stored on the site itself in
 * public/videos/ (copied from the previous site) and load only when a visitor
 * presses play. Translations of narrated stories are Markdown files in this
 * folder, named <slug>.<locale>.md.
 */
import type { CreativeCredit, CreativeWork, Localized } from '@/lib/content/types';

export const creativeIntro = {
  en: [
    'A tester has to explain a defect so clearly that someone else can fix it, and a researcher has to make a method understandable to people outside the field. Writing and telling stories is where I practise both.',
    'It is also where I try generative AI tools on real creative work, from script to finished video. Every AI-animated piece is marked as such.',
  ],
  de: [
    'Ein Tester muss einen Fehler so klar beschreiben, dass jemand anderes ihn beheben kann, und ein Forscher muss eine Methode auch für Fachfremde verständlich machen. Geschichten zu schreiben und zu erzählen ist mein Training für beides.',
    'Hier probiere ich auch generative KI-Werkzeuge an echter kreativer Arbeit aus, vom Drehbuch bis zum fertigen Video. Jedes KI-animierte Stück ist als solches gekennzeichnet.',
  ],
} satisfies Localized<string[]>;

export const creativeWorks: CreativeWork[] = [
  {
    slug: 'a-journey-by-rickshaw',
    kind: 'narrated-story',
    title: { en: 'A Journey by Rickshaw', de: 'Eine Reise mit der Rikscha' },
    originalTitle: { text: 'এ জার্নি বাই রিকশা', lang: 'bn' },
    aiDisclosure: {
      en: 'AI-animated video. Story and narration by me.',
      de: 'KI-animiertes Video. Geschichte und Erzählung von mir.',
    },
    summary: {
      en: 'A son takes his ailing father from hospital to hospital across Dhaka by rickshaw. Late one night, on the ride home, the father falls asleep on his shoulder.',
      de: 'Ein Sohn bringt seinen kranken Vater mit der Rikscha von Krankenhaus zu Krankenhaus quer durch Dhaka. Spät in der Nacht, auf der Heimfahrt, schläft der Vater an seiner Schulter ein.',
    },
    video: {
      src: '/videos/a-journey-by-rickshaw.mp4',
      poster: '/images/creative/a-journey-by-rickshaw-poster.webp',
      posterWidth: 1280,
      posterHeight: 720,
      duration: '6:50',
    },
    narration: {
      en: 'Narrated in Bangla, with Bangla captions',
      de: 'Auf Bangla erzählt, mit bengalischen Untertiteln',
    },
    credit: {
      en: 'Story, voice and video concept: Alamgir Jony',
      de: 'Geschichte, Stimme und Videokonzept: Alamgir Jony',
    },
    written: '2021-07-06',
    hasTranslation: true,
    cover: {
      front: '/images/creative/a-journey-by-rickshaw-front.webp',
      back: '/images/creative/a-journey-by-rickshaw-back.webp',
      width: 1000,
      height: 1500,
      alt: {
        en: 'Book cover of A Journey by Rickshaw: a rickshaw on a lit city street at night',
        de: 'Buchcover von „A Journey by Rickshaw“: eine Rikscha auf einer beleuchteten Stadtstraße bei Nacht',
      },
    },
  },
  {
    slug: 'the-lonely-guitar',
    kind: 'short-film',
    title: { en: 'The Lonely Guitar', de: 'Die einsame Gitarre' },
    aiDisclosure: {
      en: 'AI-animated short film.',
      de: 'KI-animierter Kurzfilm.',
    },
    summary: {
      en: 'An autumn evening and a guitar on an empty bench. A short film about letting go.',
      de: 'Ein Herbstabend und eine Gitarre auf einer leeren Bank. Ein Kurzfilm über das Loslassen.',
    },
    video: {
      src: '/videos/the-lonely-guitar.mp4',
      poster: '/images/creative/the-lonely-guitar-poster.webp',
      posterWidth: 1280,
      posterHeight: 720,
      duration: '3:00',
    },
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

export const creativeCredits: CreativeCredit[] = [
  {
    text: {
      en: 'Co-author of the Bengali novel Hrid Majhare Rakhibo (Palalik Sourabh, Dhaka, 2020)',
      de: 'Mitautor des bengalischen Romans Hrid Majhare Rakhibo (Palalik Sourabh, Dhaka, 2020)',
    },
  },
  {
    text: {
      en: 'Member of Düsseldorf Creative Writers since 2021',
      de: 'Mitglied der Düsseldorf Creative Writers seit 2021',
    },
  },
  {
    text: {
      en: 'Writes in Bengali under the pen name Alamgir Jony',
      de: 'Schreibt auf Bengalisch unter dem Pseudonym Alamgir Jony',
    },
  },
];
