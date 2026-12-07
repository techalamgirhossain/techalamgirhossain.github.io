/**
 * Privacy policy text. It describes what this static site actually does:
 * no cookies, no analytics, no third-party scripts or fonts, no contact form.
 * Review it before publishing (see docs/content-inventory.md), and update it
 * if you add analytics, embeds, a contact form or a custom domain.
 */
import type { Localized } from '@/lib/content/types';

export interface LegalSection {
  id: string;
  title: Localized;
  body: Localized<string[]>;
}

export const privacyUpdated = '2026-12-06';

export const privacySections: LegalSection[] = [
  {
    id: 'controller',
    title: { en: 'Who is responsible', de: 'Verantwortlicher' },
    body: {
      en: ['Md Alamgir Hossain, Essen, Germany. Email: alamgir.hsrw@gmail.com'],
      de: ['Md Alamgir Hossain, Essen, Deutschland. E-Mail: alamgir.hsrw@gmail.com'],
    },
  },
  {
    id: 'summary',
    title: { en: 'In short', de: 'Kurz gesagt' },
    body: {
      en: [
        'This website is a static portfolio. It sets no cookies, uses no analytics or tracking, loads no fonts or scripts from other companies, and has no contact form. The only personal data processed when you visit is the technical data your browser sends to the hosting provider.',
      ],
      de: [
        'Diese Website ist ein statisches Portfolio. Sie setzt keine Cookies, nutzt keine Analyse- oder Tracking-Werkzeuge, lädt keine Schriften oder Skripte von anderen Unternehmen und hat kein Kontaktformular. Beim Besuch werden nur die technischen Daten verarbeitet, die Ihr Browser an den Hosting-Anbieter sendet.',
      ],
    },
  },
  {
    id: 'hosting',
    title: { en: 'Hosting on GitHub Pages', de: 'Hosting auf GitHub Pages' },
    body: {
      en: [
        'The site is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you open a page, your browser sends technical data to GitHub, including your IP address, the time of the request, the page requested and your browser type. GitHub logs visitor IP addresses for security purposes.',
        'The legal basis is Article 6(1)(f) GDPR: a legitimate interest in delivering this website securely and reliably. GitHub may process data in the United States. Details, including the safeguards GitHub uses for transfers from the EU, are in the GitHub Privacy Statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
      ],
      de: [
        'Die Website wird auf GitHub Pages gehostet, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Wenn Sie eine Seite aufrufen, sendet Ihr Browser technische Daten an GitHub, darunter Ihre IP-Adresse, den Zeitpunkt der Anfrage, die aufgerufene Seite und Ihren Browsertyp. GitHub protokolliert die IP-Adressen von Besucherinnen und Besuchern zu Sicherheitszwecken.',
        'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: das berechtigte Interesse, diese Website sicher und zuverlässig bereitzustellen. GitHub kann Daten in den USA verarbeiten. Einzelheiten, auch zu den Garantien, die GitHub für Übermittlungen aus der EU nutzt, stehen in der GitHub-Datenschutzerklärung: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
      ],
    },
  },
  {
    id: 'storage',
    title: { en: 'Theme setting in your browser', de: 'Farbschema-Einstellung in Ihrem Browser' },
    body: {
      en: [
        'If you choose a light or dark theme, that choice is saved in your browser’s local storage under the key "ah-theme" so the site remembers it. It never leaves your device and is not a cookie. You can delete it at any time in your browser settings. Storing it is necessary for the function you asked for (Section 25(2) no. 2 TDDDG).',
      ],
      de: [
        'Wenn Sie ein helles oder dunkles Farbschema wählen, wird diese Wahl im lokalen Speicher Ihres Browsers unter dem Schlüssel „ah-theme“ abgelegt, damit die Website sie sich merkt. Sie verlässt Ihr Gerät nicht und ist kein Cookie. Sie können sie jederzeit in den Browsereinstellungen löschen. Die Speicherung ist für die von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).',
      ],
    },
  },
  {
    id: 'email',
    title: { en: 'Contact by email', de: 'Kontakt per E-Mail' },
    body: {
      en: [
        'If you write to me by email, I use your address and message only to reply and keep the conversation for as long as it is needed for that purpose. The legal basis is Article 6(1)(b) GDPR where your message concerns a job or collaboration, and Article 6(1)(f) GDPR otherwise.',
      ],
      de: [
        'Wenn Sie mir eine E-Mail schreiben, nutze ich Ihre Adresse und Nachricht nur für die Antwort und bewahre den Austausch so lange auf, wie es dafür nötig ist. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um eine Stelle oder Zusammenarbeit geht, sonst Art. 6 Abs. 1 lit. f DSGVO.',
      ],
    },
  },
  {
    id: 'links',
    title: { en: 'Links to other websites', de: 'Links zu anderen Websites' },
    body: {
      en: [
        'This site links to LinkedIn, GitHub, Google Scholar, IEEE Xplore and doi.org. Nothing is loaded from these services until you click a link. After that, their own privacy policies apply.',
      ],
      de: [
        'Diese Website verlinkt auf LinkedIn, GitHub, Google Scholar, IEEE Xplore und doi.org. Von diesen Diensten wird nichts geladen, bevor Sie auf einen Link klicken. Danach gelten deren eigene Datenschutzerklärungen.',
      ],
    },
  },
  {
    id: 'rights',
    title: { en: 'Your rights', de: 'Ihre Rechte' },
    body: {
      en: [
        'You have the right to access, rectification, erasure, restriction of processing, data portability and to object to processing based on legitimate interests (Articles 15 to 21 GDPR). To use these rights, write to the email address above.',
        'You can also complain to a data protection supervisory authority, for example the one responsible for North Rhine-Westphalia: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW).',
      ],
      de: [
        'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und auf Widerspruch gegen Verarbeitungen, die auf berechtigten Interessen beruhen (Art. 15 bis 21 DSGVO). Schreiben Sie dafür an die oben genannte E-Mail-Adresse.',
        'Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel bei der für Nordrhein-Westfalen zuständigen Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW).',
      ],
    },
  },
];
