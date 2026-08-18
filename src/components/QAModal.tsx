import React from 'react';
import { AIQualityAssuranceDashboard } from './AIQualityAssuranceDashboard';
import { X, Award } from 'lucide-react';

interface QAModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnnounce?: (msg: string) => void;
}

export const QAModal: React.FC<QAModalProps> = ({
  isOpen,
  onClose,
  onAnnounce
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qa-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100 bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-2xs">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h2 id="qa-modal-title" className="text-sm sm:text-base font-bold text-white leading-none">
                AI Quality Assurance Dashboard & Certificate
              </h2>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Comprehensive multi-pillar verification: Security, Accessibility, Testing, Code Quality & Problem Alignment
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Quality Assurance modal (Escape)"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50/50">
          <AIQualityAssuranceDashboard onAnnounce={onAnnounce} />
        </div>
      </div>
    </div>
  );
};
