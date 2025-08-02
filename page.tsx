import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import XPBadge from '@components/XPBadge';

// Mapping zwischen Slugs und dynamischen MDX‑Importen. 
// Dank der in tsconfig.json definierten Pfad‑Aliases können wir die Inhalte leicht importieren.
const mdxImports: Record<string, () => Promise<any>> = {
  'kapitel-01': () => import('@content/kapitel-01.mdx'),
  'kapitel-02': () => import('@content/kapitel-02.mdx'),
  'kapitel-03': () => import('@content/kapitel-03.mdx'),
  'kapitel-04': () => import('@content/kapitel-04.mdx'),
  'kapitel-05': () => import('@content/kapitel-05.mdx'),
  'kapitel-06': () => import('@content/kapitel-06.mdx'),
  'kapitel-07': () => import('@content/kapitel-07.mdx'),
  'kapitel-08': () => import('@content/kapitel-08.mdx'),
  'kapitel-09': () => import('@content/kapitel-09.mdx'),
  'kapitel-10': () => import('@content/kapitel-10.mdx'),
  'kapitel-11': () => import('@content/kapitel-11.mdx'),
  'kapitel-12': () => import('@content/kapitel-12.mdx'),
  'kapitel-13': () => import('@content/kapitel-13.mdx'),
  'kapitel-14': () => import('@content/kapitel-14.mdx'),
  'kapitel-15': () => import('@content/kapitel-15.mdx'),
  'kapitel-16': () => import('@content/kapitel-16.mdx'),
  'kapitel-17': () => import('@content/kapitel-17.mdx'),
};

interface PageProps {
  params: { slug: string };
}

/**
 * Dynamische Seite für jedes Kapitel. 
 * Lädt die entsprechende MDX‑Datei und rendert sie innerhalb des Layouts. 
 */
export default async function KapitelPage({ params }: PageProps) {
  const importMdx = mdxImports[params.slug];
  if (!importMdx) {
    return notFound();
  }
  const mdxModule = await importMdx();
  const { default: Content, frontMatter } = mdxModule;
  const xp = frontMatter?.xp ?? 0;
  return (
    <main className="max-w-3xl mx-auto p-6">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{frontMatter?.title}</h1>
        <XPBadge xp={xp} />
      </header>
      <article className="prose dark:prose-invert">
        <Content />
      </article>
    </main>
  );
}