// components/resume/PreviewModal.tsx
'use client';

import React, { useRef, useState } from 'react';
import { X, Printer, ZoomIn, ZoomOut } from 'lucide-react';
import { TemplateRenderer, ResumeData } from '@/components/templates/TemplateRenderer';
import { SendEmailButton } from './SendEmailButton';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  isOpen,
  onClose,
  resumeData,
}) => {
  const [scale, setScale] = useState(0.75);
  const contentRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 1.5));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.3));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 z-[100] animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[101] flex flex-col">
        {/* Toolbar */}
        <div className="bg-base-100 border-b border-base-300 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold">Aperçu du CV</h2>
            <div className="badge badge-outline">{resumeData.templateId}</div>
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <div className="join">
              <button
                onClick={handleZoomOut}
                className="btn btn-sm join-item"
                disabled={scale <= 0.3}
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button className="btn btn-sm join-item">
                {Math.round(scale * 100)}%
              </button>
              <button
                onClick={handleZoomIn}
                className="btn btn-sm join-item"
                disabled={scale >= 1.5}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <div className="divider divider-horizontal mx-0"></div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <SendEmailButton 
                resumeId={resumeData.id}
                userEmail={resumeData.email}
                variant="outline"
              />

                 <button
                onClick={handlePrint}
                className="btn btn-outline btn-sm gap-2"
                 title="Utilisez Ctrl+P puis 'Enregistrer au format PDF'"
               ></button>
               
              <button
                onClick={handlePrint}
                className="btn btn-outline btn-sm gap-2"
              >
                <Printer className="w-4 h-4" />
                Imprimer
              </button>

              <div className="divider divider-horizontal mx-0"></div>

              <button 
                onClick={onClose} 
                className="btn btn-ghost btn-sm btn-circle"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 overflow-auto bg-gray-200 p-8">
          <div className="max-w-fit mx-auto" ref={contentRef}>
            <TemplateRenderer data={resumeData} scale={scale} />
          </div>
        </div>
      </div>
    </>
  );
};