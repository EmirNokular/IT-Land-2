import './globals.css';
import type { ReactNode } from 'react';

/**
 * RootLayout definiert den globalen HTML‑Rahmen. 
 * Sie bindet das Tailwind‑CSS und sorgt für eine einfache Dark‑Mode‑Unterstützung via `dark`‑Klasse auf dem html‑Element.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className="scroll-smooth">
      {/* Dark‑Mode kann über toggeln der Klasse `dark` am <html> Element aktiviert werden. */}
      <body className="bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 font-sans">
        {children}
      </body>
    </html>
  );
}