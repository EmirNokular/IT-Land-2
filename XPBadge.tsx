interface XPBadgeProps {
  xp: number;
}

/**
 * Zeigt die gesammelten Erfahrungspunkte für ein Kapitel an. 
 */
export default function XPBadge({ xp }: XPBadgeProps) {
  return (
    <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-secondary text-white">
      {xp} XP
    </span>
  );
}