import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { ResumeDocumentSheet } from './ResumeDocumentSheet';

export function ResumePreview({ resume, previewMode }) {
  const [zoom, setZoom] = useState(0.76);

  const adjustZoom = (delta) => {
    setZoom((z) => Math.max(0.45, Math.min(1.15, Number((z + delta).toFixed(2)))));
  };

  const sheetWidth = 794;
  const sheetHeight = 1123;

  return (
    <div className="flex h-full flex-col bg-[#ECEEF2]">
      <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-4 py-2 text-xs text-slate-600 no-print">
        <span className="font-medium text-slate-500">A4 Document · 210 × 297 mm</span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => adjustZoom(-0.1)}
            aria-label="Zoom out"
            className="rounded p-1 hover:bg-slate-200/70 text-slate-600 cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-12 text-center font-semibold text-slate-800 tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => adjustZoom(0.1)}
            aria-label="Zoom in"
            className="rounded p-1 hover:bg-slate-200/70 text-slate-600 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(previewMode ? 0.9 : 0.76)}
            title="Reset zoom"
            className="ml-1 rounded p-1 hover:bg-slate-200/70 text-slate-500 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto panel-scroll p-6 sm:p-10 flex justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: `${sheetWidth * zoom}px`,
            minHeight: `${sheetHeight * zoom}px`,
          }}
          className="shrink-0"
        >
          <div
            className="origin-top-left transition-transform duration-150"
            style={{
              width: `${sheetWidth}px`,
              transform: `scale(${zoom})`,
            }}
          >
            <ResumeDocumentSheet resume={resume} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
