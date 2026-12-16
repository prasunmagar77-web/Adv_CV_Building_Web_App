import React from 'react';
import { motion } from 'motion/react';

export function ProgressBar({
  value,
  label,
  showValue = true,
  accentColor = '#4F46E5',
  heightClass = 'h-1.5',
}) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          {label && <span className="font-medium text-slate-600">{label}</span>}
          {showValue && (
            <span className="font-semibold text-slate-900 tabular-nums">{clamped}%</span>
          )}
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${heightClass}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{ backgroundColor: accentColor }}
        />
      </div>
    </div>
  );
}
