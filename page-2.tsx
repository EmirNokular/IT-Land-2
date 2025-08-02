import Link from 'next/link';

/**
 * Startseite der Lernplattform. 
 * Listet alle Kapitel mit Links und zeigt den Fortschritt als einfache Liste.
 */
const chapters = [
  { slug: 'kapitel-01', title: 'Kapitel 01 – Grundbegriffe der Datenverarbeitung' },
  { slug: 'kapitel-02', title: 'Kapitel 02 – Boolesche Algebra & Zahlensysteme' },
  { slug: 'kapitel-03', title: 'Kapitel 03 – Eingabegeräte' },
  { slug: 'kapitel-04', title: 'Kapitel 04 – Rechenwerke und Speicher' },
  { slug: 'kapitel-05', title: 'Kapitel 05 – Ausgabegeräte' },
  { slug: 'kapitel-06', title: 'Kapitel 06 – Dateispeicherung, Programmierung & Werkzeuge' },
  { slug: 'kapitel-07', title: 'Kapitel 07 – Programmiersprachen' },
  { slug: 'kapitel-08', title: 'Kapitel 08 – Betriebssysteme' },
  { slug: 'kapitel-09', title: 'Kapitel 09 – Software' },
  { slug: 'kapitel-10', title: 'Kapitel 10 – Datenbanken' },
  { slug: 'kapitel-11', title: 'Kapitel 11 – Einführung in Computernetze' },
  { slug: 'kapitel-12', title: 'Kapitel 12 – Kommunikation in Computernetzen' },
  { slug: 'kapitel-13', title: 'Kapitel 13 – Netzwerke und Netzwerkdienste' },
  { slug: 'kapitel-14', title: 'Kapitel 14 – Datensicherheit' },
  { slug: 'kapitel-15', title: 'Kapitel 15 – Datenschutz' },
  { slug: 'kapitel-16', title: 'Kapitel 16 – Auswirkungen der IT auf Mensch und Natur' },
  { slug: 'kapitel-17', title: 'Kapitel 17 – E‑Business und E‑Commerce' },
];

export default function HomePage() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">IT‑Grundlagen Lernpfad</h1>
      <p className="mb-6">Wähle ein Kapitel, um loszulegen und XP zu sammeln.</p>
      <ul className="space-y-3">
        {chapters.map((chapter) => (
          <li key={chapter.slug}>
            <Link
              href={`/kapitel/${chapter.slug}`}
              className="block p-4 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              {chapter.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}