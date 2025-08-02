import { motion } from 'framer-motion';

interface ProgressBarProps {
  /** Aktuelle XP oder Kapitelzahl */
  current: number;
  /** Maximale XP oder Kapitelanzahl */
  total: number;
}

/**
 * ProgressBar visualisiert den Fortschritt durch einen Balken. 
 * Für einen sanften Effekt wird Framer Motion eingesetzt. 
 */
export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = total === 0 ? 0 : (current / total) * 100;
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
      className="w-full bg-gray-200 dark:bg-gray-700 rounded h-2 overflow-hidden"
    >
      <motion.div
        className="h-2 bg-primary"
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
}