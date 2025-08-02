/**
 * Duplikat der Gamification‑Hilfsfunktionen aus `src/lib/gamification.ts`. 
 * Diese Datei wird bereitgestellt, falls die Synchronisierung des Originals nicht möglich ist.
 */
export function getXP(): number {
  if (typeof window === 'undefined') return 0;
  const value = localStorage.getItem('xp');
  return value ? parseInt(value, 10) : 0;
}

export function addXP(amount: number): void {
  if (typeof window === 'undefined') return;
  const current = getXP();
  localStorage.setItem('xp', String(current + amount));
}

export function resetXP(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('xp');
}