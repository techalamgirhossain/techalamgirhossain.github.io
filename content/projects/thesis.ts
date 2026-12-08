/**
 * The master's thesis page (/projects/shoplifting-detection/).
 *
 * Facts about the thesis come from the previous site. Sections that describe
 * the field in general (technology roles, dataset challenges, privacy and
 * ethics) are written as considerations, not as findings. Update `status` on
 * each capability and fill in `metrics` when the evaluation is complete; a
 * metric without a value is shown as "Evaluation pending".
 */
import type { Localized } from '@/lib/content/types';

export type CapabilityStatus = 'designed' | 'in-development' | 'implemented' | 'validated';

export interface PipelineStage {
  id: string;
  name: Localized;
  tool: string;
  detail: Localized;
  status: CapabilityStatus;
}

export interface Metric {
  id: string;
  label: Localized;
  explains: Localized;
  /** Leave null until the measured value is final. */
  value: string | null;
}

export const thesis = {
  slug: 'shoplifting-detection',
  officialTitle:
    'Artificial Intelligence-Based Retail Theft Detection through Multi-Object Tracking and Deep Learning-Based Human Behavior Recognition Using 3D Convolutional Neural Networks',
  titleTranslation: {
    en: '',
    de: 'KI-basierte Erkennung von Diebstahl im Einzelhandel durch Multi-Object-Tracking und Deep-Learning-basierte Erkennung menschlichen Verhaltens mit 3D-Convolutional-Neural-Networks',
  } satisfies Localized,
  shortTitle: { en: 'AI-Based Retail Theft Detection', de: 'KI-basierte Diebstahlerkennung im Einzelhandel' } satisfies Localized,
  details: [
    { label: { en: 'Degree', de: 'Studiengang' }, value: { en: 'MSc Information Engineering and Computer Science', de: 'M.Sc. Information Engineering and Computer Science' } },
    { label: { en: 'University', de: 'Hochschule' }, value: { en: 'Hochschule Rhein-Waal', de: 'Hochschule Rhein-Waal' } },
    { label: { en: 'Industry partner', de: 'Praxispartner' }, value: { en: 'Backpunkt Management IT Solutions, Mülheim an der Ruhr', de: 'Backpunkt Management IT Solutions, Mülheim an der Ruhr' } },
    { label: { en: 'Period', de: 'Zeitraum' }, value: { en: 'August 2026 to December 2026', de: 'August 2026 bis Dezember 2026' } },
    { label: { en: 'Status', de: 'Status' }, value: { en: 'In development, evaluation pending', de: 'In Entwicklung, Evaluation ausstehend' } },
  ],
  summary: {
    en: 'An AI-based video surveillance system that watches store camera feeds, follows each person through the scene and flags behaviour patterns that look like shoplifting, in real time and on edge hardware.',
    de: 'Ein KI-basiertes Videoüberwachungssystem, das die Kamerabilder im Geschäft auswertet, jede Person durch die Szene verfolgt und Verhaltensmuster markiert, die auf Ladendiebstahl hindeuten, in Echtzeit und auf Edge-Hardware.',
  } satisfies Localized,
  motivation: {
    en: [
      'Retail staff cannot watch every camera feed all day, and most theft is noticed only when stock is counted. Recorded video helps after the fact, but it does not help the person standing at the till.',
      'The thesis asks whether a deep learning pipeline can recognise shoplifting behaviour from ordinary surveillance video quickly enough to alert staff while the person is still in the store, and whether it can do so on an edge device rather than in a server room.',
    ],
    de: [
      'Das Personal im Geschäft kann nicht den ganzen Tag jede Kamera im Blick behalten, und die meisten Diebstähle fallen erst bei der Inventur auf. Aufzeichnungen helfen im Nachhinein, aber nicht der Person an der Kasse.',
      'Die Arbeit untersucht, ob eine Deep-Learning-Pipeline Ladendiebstahl in gewöhnlichen Überwachungsvideos schnell genug erkennen kann, um das Personal zu alarmieren, solange die Person noch im Geschäft ist, und ob das auf einem Edge-Gerät statt in einem Serverraum möglich ist.',
    ],
  } satisfies Localized<string[]>,
  researchQuestions: {
    en: [
      'Can a deep learning pipeline recognise shoplifting behaviour in ordinary surveillance video quickly enough to alert staff while the person is still in the store?',
      'Can the same pipeline run in real time on an edge device rather than on a server?',
    ],
    de: [
      'Kann eine Deep-Learning-Pipeline Ladendiebstahl in gewöhnlichen Überwachungsvideos schnell genug erkennen, um das Personal zu alarmieren, solange die Person noch im Geschäft ist?',
      'Kann dieselbe Pipeline in Echtzeit auf einem Edge-Gerät statt auf einem Server laufen?',
    ],
  } satisfies Localized<string[]>,
  pipeline: [
    {
      id: 'input',
      name: { en: 'CCTV video input', de: 'Videoeingang' },
      tool: 'OpenCV',
      detail: {
        en: 'Store camera streams are opened and decoded into individual frames.',
        de: 'Die Kamerastreams des Geschäfts werden geöffnet und in einzelne Bilder dekodiert.',
      },
      status: 'in-development',
    },
    {
      id: 'frames',
      name: { en: 'Frame processing', de: 'Bildaufbereitung' },
      tool: 'OpenCV',
      detail: {
        en: 'Frames are prepared one by one so every later stage receives input at a steady rate.',
        de: 'Die Bilder werden einzeln aufbereitet, damit jede folgende Stufe ihre Eingaben in gleichmäßigem Takt erhält.',
      },
      status: 'in-development',
    },
    {
      id: 'detection',
      name: { en: 'Object detection', de: 'Objekterkennung' },
      tool: 'YOLO',
      detail: {
        en: 'A YOLO detector finds every person in each frame and returns a bounding box and a confidence score.',
        de: 'Ein YOLO-Detektor findet jede Person im Bild und liefert eine Bounding Box und einen Konfidenzwert.',
      },
      status: 'in-development',
    },
    {
      id: 'tracking',
      name: { en: 'Multi-object tracking', de: 'Multi-Object-Tracking' },
      tool: 'DeepSORT',
      detail: {
        en: 'DeepSORT links detections across frames, so each person keeps one track identity while moving through the store.',
        de: 'DeepSORT verknüpft die Erkennungen über mehrere Bilder hinweg, sodass jede Person ihre Track-Identität behält, während sie sich durch das Geschäft bewegt.',
      },
      status: 'in-development',
    },
    {
      id: 'behaviour',
      name: { en: 'Human behaviour recognition', de: 'Verhaltenserkennung' },
      tool: '3D-CNN',
      detail: {
        en: 'Short clips of each tracked person go to a 3D convolutional network that classifies the movement pattern over time.',
        de: 'Kurze Clips jeder verfolgten Person gehen an ein 3D-Convolutional-Netz, das das Bewegungsmuster über die Zeit klassifiziert.',
      },
      status: 'in-development',
    },
    {
      id: 'assessment',
      name: { en: 'Suspicious activity assessment', de: 'Bewertung verdächtiger Aktivität' },
      tool: 'Decision logic',
      detail: {
        en: 'A track is marked as suspicious only when the classification passes a confidence threshold.',
        de: 'Eine Spur wird nur dann als verdächtig markiert, wenn die Klassifikation eine Konfidenzschwelle überschreitet.',
      },
      status: 'designed',
    },
    {
      id: 'review',
      name: { en: 'Human review and notification', de: 'Menschliche Prüfung und Benachrichtigung' },
      tool: 'Staff alert',
      detail: {
        en: 'The system raises an alert for store staff. A person looks at the situation and decides what happens next.',
        de: 'Das System alarmiert das Personal. Ein Mensch sieht sich die Situation an und entscheidet, was als Nächstes passiert.',
      },
      status: 'designed',
    },
  ] satisfies PipelineStage[],
  technologies: [
    {
      name: 'Python',
      role: {
        en: 'The language the whole pipeline is written in, from video handling to model evaluation.',
        de: 'Die Sprache der gesamten Pipeline, von der Videoverarbeitung bis zur Modellevaluation.',
      },
    },
    {
      name: 'OpenCV',
      role: {
        en: 'Reads camera streams, decodes frames and handles the image operations between the models.',
        de: 'Liest Kamerastreams, dekodiert Bilder und übernimmt die Bildoperationen zwischen den Modellen.',
      },
    },
    {
      name: 'YOLO',
      role: {
        en: 'A single-pass object detector fast enough for video. Here it finds the people in each frame.',
        de: 'Ein Objektdetektor, der ein Bild in einem Durchgang auswertet und damit schnell genug für Video ist. Hier findet er die Personen in jedem Bild.',
      },
    },
    {
      name: 'DeepSORT',
      role: {
        en: 'A multi-object tracker that combines motion prediction with appearance features, so a person keeps the same track ID across frames and short occlusions.',
        de: 'Ein Multi-Object-Tracker, der Bewegungsvorhersage mit Erscheinungsmerkmalen kombiniert, sodass eine Person über Bilder und kurze Verdeckungen hinweg dieselbe Track-ID behält.',
      },
    },
    {
      name: '3D-CNN',
      role: {
        en: 'A convolutional network that looks at a short stack of frames at once, so it learns movement over time rather than single poses.',
        de: 'Ein Convolutional-Netz, das einen kurzen Stapel von Bildern gleichzeitig betrachtet und so Bewegung über die Zeit statt einzelner Posen lernt.',
      },
    },
    {
      name: 'PyTorch / TensorFlow',
      role: {
        en: 'The deep learning frameworks used to train and run the models.',
        de: 'Die Deep-Learning-Frameworks, mit denen die Modelle trainiert und ausgeführt werden.',
      },
    },
  ],
  metrics: [
    { id: 'precision', label: { en: 'Precision', de: 'Präzision' }, explains: { en: 'Of all alerts, the share that were real incidents.', de: 'Anteil der Alarme, die echte Vorfälle waren.' }, value: null },
    { id: 'recall', label: { en: 'Recall', de: 'Recall' }, explains: { en: 'Of all real incidents, the share that raised an alert.', de: 'Anteil der echten Vorfälle, die einen Alarm ausgelöst haben.' }, value: null },
    { id: 'f1', label: { en: 'F1-score', de: 'F1-Score' }, explains: { en: 'The balance of precision and recall in one number.', de: 'Das Gleichgewicht aus Präzision und Recall in einer Zahl.' }, value: null },
    { id: 'fpr', label: { en: 'False-positive rate', de: 'Falsch-Positiv-Rate' }, explains: { en: 'How often ordinary behaviour is flagged. The cost here is suspicion on an innocent shopper.', de: 'Wie oft gewöhnliches Verhalten markiert wird. Der Preis ist ein Verdacht gegen eine unschuldige Person.' }, value: null },
    { id: 'fnr', label: { en: 'False-negative rate', de: 'Falsch-Negativ-Rate' }, explains: { en: 'How often a real incident goes unnoticed.', de: 'Wie oft ein echter Vorfall unbemerkt bleibt.' }, value: null },
    { id: 'tracking', label: { en: 'Tracking performance', de: 'Tracking-Leistung' }, explains: { en: 'How reliably each person keeps one identity, for example MOTA or IDF1.', de: 'Wie zuverlässig jede Person eine Identität behält, etwa MOTA oder IDF1.' }, value: null },
    { id: 'latency', label: { en: 'Inference latency', de: 'Inferenzlatenz' }, explains: { en: 'Time from a frame arriving to a decision.', de: 'Zeit vom Eintreffen eines Bildes bis zur Entscheidung.' }, value: null },
    { id: 'fps', label: { en: 'Frames per second', de: 'Bilder pro Sekunde' }, explains: { en: 'Throughput on the target hardware.', de: 'Durchsatz auf der Zielhardware.' }, value: null },
    { id: 'dataset', label: { en: 'Dataset', de: 'Datensatz' }, explains: { en: 'Source, size and class balance of the evaluation data.', de: 'Herkunft, Umfang und Klassenverteilung der Evaluationsdaten.' }, value: null },
    { id: 'hardware', label: { en: 'Hardware', de: 'Hardware' }, explains: { en: 'The edge device and configuration the figures were measured on.', de: 'Das Edge-Gerät und die Konfiguration, auf der gemessen wurde.' }, value: null },
  ] satisfies Metric[],
  literature: {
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
  } satisfies Localized<string[]>,
  datasetChallenges: {
    en: [
      'Theft is rare in real footage, so examples of the behaviour are scarce next to hours of ordinary shopping.',
      'Real store video shows identifiable people and cannot be shared freely. Staged recordings are easier to use but may not look like real behaviour.',
      'Shelves and other customers hide hands and bags, and every store has different camera angles and lighting.',
      'Labels take judgement: the same hand movement can be ordinary or suspicious depending on what happens next.',
    ],
    de: [
      'Diebstahl ist in echten Aufnahmen selten, daher gibt es neben Stunden gewöhnlichen Einkaufens nur wenige Beispiele für das Verhalten.',
      'Echte Ladenvideos zeigen erkennbare Personen und dürfen nicht frei weitergegeben werden. Gestellte Aufnahmen sind leichter nutzbar, sehen aber womöglich nicht wie echtes Verhalten aus.',
      'Regale und andere Kundschaft verdecken Hände und Taschen, und jedes Geschäft hat andere Kamerawinkel und Lichtverhältnisse.',
      'Die Annotation verlangt Urteilsvermögen: Dieselbe Handbewegung kann gewöhnlich oder verdächtig sein, je nachdem, was danach passiert.',
    ],
  } satisfies Localized<string[]>,
  considerations: {
    note: {
      en: 'These are the questions any deployment of a system like this has to answer. They describe requirements, not a deployed system.',
      de: 'Diese Fragen muss jeder Einsatz eines solchen Systems beantworten. Sie beschreiben Anforderungen, kein eingesetztes System.',
    },
    groups: [
      {
        id: 'privacy',
        title: { en: 'Privacy and GDPR', de: 'Datenschutz und DSGVO' },
        points: {
          en: [
            'Video of identifiable people is personal data. Processing it needs a legal basis under Article 6 GDPR, and shoppers have to be told about it before they enter the monitored area.',
            'Systematic monitoring of a publicly accessible area on a large scale requires a data protection impact assessment (Article 35 GDPR).',
            'Data minimisation: keep only the clips that triggered an alert, for a fixed and short period, and track people by anonymous track IDs rather than names or faces.',
          ],
          de: [
            'Videoaufnahmen erkennbarer Personen sind personenbezogene Daten. Ihre Verarbeitung braucht eine Rechtsgrundlage nach Art. 6 DSGVO, und Kundinnen und Kunden müssen informiert werden, bevor sie den überwachten Bereich betreten.',
            'Die systematische umfangreiche Überwachung öffentlich zugänglicher Bereiche erfordert eine Datenschutz-Folgenabschätzung (Art. 35 DSGVO).',
            'Datenminimierung: nur die Clips speichern, die einen Alarm ausgelöst haben, für eine feste, kurze Frist, und Personen über anonyme Track-IDs statt über Namen oder Gesichter verfolgen.',
          ],
        },
      },
      {
        id: 'ethics',
        title: { en: 'Ethics and fairness', de: 'Ethik und Fairness' },
        points: {
          en: [
            'Every false positive puts suspicion on an innocent person. The false-positive rate matters as much as accuracy.',
            'The model has to be checked for uneven error rates across groups of people, clothing and body types before it is trusted anywhere.',
            'A behaviour pattern is not intent. The system can only say that a movement resembles something it was trained on.',
          ],
          de: [
            'Jedes falsch-positive Ergebnis bringt eine unschuldige Person in Verdacht. Die Falsch-Positiv-Rate zählt so viel wie die Genauigkeit.',
            'Das Modell muss auf ungleich verteilte Fehlerraten über Personengruppen, Kleidung und Körperformen geprüft werden, bevor man ihm irgendwo vertraut.',
            'Ein Verhaltensmuster ist keine Absicht. Das System kann nur sagen, dass eine Bewegung etwas ähnelt, worauf es trainiert wurde.',
          ],
        },
      },
      {
        id: 'human',
        title: { en: 'Human verification', de: 'Menschliche Prüfung' },
        points: {
          en: [
            'An alert is a prompt to look, never a verdict. A member of staff decides what happens next.',
            'No decision with legal or similarly significant effect on a person may rest on automated processing alone (Article 22 GDPR).',
          ],
          de: [
            'Ein Alarm ist ein Anlass hinzusehen, nie ein Urteil. Eine Mitarbeiterin oder ein Mitarbeiter entscheidet, was als Nächstes passiert.',
            'Keine Entscheidung mit rechtlicher oder ähnlich erheblicher Wirkung für eine Person darf allein auf automatisierter Verarbeitung beruhen (Art. 22 DSGVO).',
          ],
        },
      },
    ],
  },
  limitations: {
    en: [
      'Evaluation figures are not available yet, so no claim about accuracy or speed is made on this page.',
      'Models trained on public or staged datasets may behave differently in a real store.',
      'Edge hardware limits model size, which can cost accuracy.',
    ],
    de: [
      'Evaluationsergebnisse liegen noch nicht vor, deshalb trifft diese Seite keine Aussage über Genauigkeit oder Geschwindigkeit.',
      'Modelle, die auf öffentlichen oder gestellten Datensätzen trainiert wurden, können sich in einem echten Geschäft anders verhalten.',
      'Edge-Hardware begrenzt die Modellgröße, was Genauigkeit kosten kann.',
    ],
  } satisfies Localized<string[]>,
  statusNote: {
    en: 'The thesis is in development. Accuracy, latency and throughput figures will be added when the thesis is submitted in December 2026.',
    de: 'Die Arbeit ist in Entwicklung. Werte zu Genauigkeit, Latenz und Durchsatz folgen mit der Abgabe der Arbeit im Dezember 2026.',
  } satisfies Localized,
};
