// components/templates/TemplateSelector.tsx
'use client';

import React, { useState } from 'react';
import { Check, Lock, Sparkles } from 'lucide-react';
import { TEMPLATES, COLOR_THEMES, TemplateConfig } from '@/lib/templates';
import { TemplateRenderer, ResumeData } from './TemplateRenderer';

interface TemplateSelectorProps {
  currentTemplate: string;
  currentColor: string;
  resumeData: ResumeData;
  onTemplateChange: (templateId: string) => void;
  onColorChange: (color: string) => void;
  userPlan?: 'FREE' | 'PREMIUM';
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  currentTemplate,
  currentColor,
  resumeData,
  onTemplateChange,
  onColorChange,
  userPlan = 'FREE',
}) => {
  const [activeTab, setActiveTab] = useState<'templates' | 'colors'>('templates');
  const [selectedTemplate, setSelectedTemplate] = useState(currentTemplate);
  const [selectedColor, setSelectedColor] = useState(currentColor);
  const [previewData, setPreviewData] = useState<ResumeData>({
    ...resumeData,
    templateId: currentTemplate,
    colorTheme: currentColor,
  });

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setPreviewData({ ...previewData, templateId });
  };

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    setPreviewData({ ...previewData, colorTheme: color });
  };

  const handleApply = () => {
    onTemplateChange(selectedTemplate);
    onColorChange(selectedColor);
  };

  const hasChanges =
    selectedTemplate !== currentTemplate || selectedColor !== currentColor;

  const categorizedTemplates = TEMPLATES.reduce((acc, template) => {
    if (!acc[template.category]) {
      acc[template.category] = [];
    }
    acc[template.category].push(template);
    return acc;
  }, {} as Record<string, TemplateConfig[]>);

  const categorizedColors = COLOR_THEMES.reduce((acc, color) => {
    if (!acc[color.category]) {
      acc[color.category] = [];
    }
    acc[color.category].push(color);
    return acc;
  }, {} as Record<string, typeof COLOR_THEMES>);

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="tabs tabs-boxed bg-base-200 p-1">
        <button
          className={`tab gap-2 ${activeTab === 'templates' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('templates')}
        >
          <Sparkles className="w-4 h-4" />
          Templates
        </button>
        <button
          className={`tab gap-2 ${activeTab === 'colors' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('colors')}
        >
          <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
          Couleurs
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Options de sélection */}
        <div className="lg:col-span-1 space-y-4">
          {activeTab === 'templates' ? (
            <div className="space-y-6">
              {Object.entries(categorizedTemplates).map(([category, templates]) => (
                <div key={category}>
                  <h3 className="text-sm font-semibold text-base-content/60 uppercase tracking-wider mb-3">
                    {category}
                  </h3>
                  <div className="space-y-2">
                    {templates.map((template) => (
                      <TemplateCard
                        key={template.id}
                        template={template}
                        isSelected={selectedTemplate === template.id}
                        onSelect={() => handleTemplateSelect(template.id)}
                        userPlan={userPlan}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(categorizedColors).map(([category, colors]) => (
                <div key={category}>
                  <h3 className="text-sm font-semibold text-base-content/60 uppercase tracking-wider mb-3">
                    {category}
                  </h3>
                  <div className="grid grid-cols-4 gap-2">
                    {colors.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => handleColorSelect(color.value)}
                        className={`relative w-full aspect-square rounded-lg border-2 transition-all hover:scale-110 ${
                          selectedColor === color.value
                            ? 'border-base-content scale-110 shadow-lg'
                            : 'border-base-300'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      >
                        {selectedColor === color.value && (
                          <Check className="w-5 h-5 text-white absolute inset-0 m-auto drop-shadow" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bouton d'application */}
          {hasChanges && (
            <div className="sticky bottom-4 pt-4">
              <button onClick={handleApply} className="btn btn-primary w-full gap-2">
                <Check className="w-5 h-5" />
                Appliquer les modifications
              </button>
            </div>
          )}
        </div>

        {/* Prévisualisation */}
        <div className="lg:col-span-2">
          <div className="sticky top-6">
            <div className="card bg-base-100 border border-base-300 shadow-xl">
              <div className="card-body p-4">
                <h3 className="font-bold text-lg mb-4">Aperçu en temps réel</h3>
                <div className="overflow-auto" style={{ maxHeight: '70vh' }}>
                  <TemplateRenderer data={previewData} scale={0.5} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant pour une carte de template
interface TemplateCardProps {
  template: TemplateConfig;
  isSelected: boolean;
  onSelect: () => void;
  userPlan: 'FREE' | 'PREMIUM';
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  isSelected,
  onSelect,
  userPlan,
}) => {
  const isLocked = template.isPremium && userPlan === 'FREE';

  return (
    <button
      onClick={isLocked ? undefined : onSelect}
      disabled={isLocked}
      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
        isSelected
          ? 'border-primary bg-primary/5'
          : isLocked
          ? 'border-base-300 bg-base-200 opacity-50 cursor-not-allowed'
          : 'border-base-300 hover:border-primary/50 hover:bg-base-200'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-bold truncate">{template.name}</h4>
            {template.isPremium && (
              <div className="badge badge-warning badge-sm gap-1">
                <Lock className="w-3 h-3" />
                Pro
              </div>
            )}
          </div>
          <p className="text-xs text-base-content/60 line-clamp-2">
            {template.description}
          </p>
        </div>
        {isSelected && !isLocked && (
          <div className="flex-shrink-0">
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <Check className="w-4 h-4 text-primary-content" />
            </div>
          </div>
        )}
      </div>
    </button>
  );
};