// lib/templates.ts
export interface TemplateConfig {
  id: string;
  name: string;
  description: string;
  category: 'modern' | 'classic' | 'creative' | 'minimal' | 'professional';
  preview: string;
  isPremium?: boolean;
}

export const TEMPLATES: TemplateConfig[] = [
  {
    id: 'modern-1',
    name: 'Modern Pro',
    description: 'Design moderne et épuré avec mise en page en colonnes',
    category: 'modern',
    preview: '/templates/modern-1.png',
  },
  {
    id: 'classic',
    name: 'Classique',
    description: 'Template traditionnel et professionnel',
    category: 'classic',
    preview: '/templates/classic.png',
  },
  {
    id: 'creative',
    name: 'Créatif',
    description: 'Design audacieux pour les métiers créatifs',
    category: 'creative',
    preview: '/templates/creative.png',
    isPremium: true,
  },
  {
    id: 'minimal',
    name: 'Minimaliste',
    description: 'Design épuré et minimaliste',
    category: 'minimal',
    preview: '/templates/minimal.png',
  },
  {
    id: 'professional',
    name: 'Professionnel',
    description: 'Template élégant pour les cadres',
    category: 'professional',
    preview: '/templates/professional.png',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Design haut de gamme pour dirigeants',
    category: 'professional',
    preview: '/templates/executive.png',
    isPremium: true,
  },
  {
    id: 'technical',
    name: 'Technique',
    description: 'Optimisé pour les développeurs et ingénieurs',
    category: 'modern',
    preview: '/templates/technical.png',
  },
];

export const COLOR_THEMES = [
  { name: 'Bleu', value: '#3b82f6', category: 'Professionnel' },
  { name: 'Indigo', value: '#6366f1', category: 'Moderne' },
  { name: 'Violet', value: '#8b5cf6', category: 'Créatif' },
  { name: 'Rose', value: '#ec4899', category: 'Créatif' },
  { name: 'Rouge', value: '#ef4444', category: 'Dynamique' },
  { name: 'Orange', value: '#f97316', category: 'Énergique' },
  { name: 'Ambre', value: '#f59e0b', category: 'Chaleureux' },
  { name: 'Vert', value: '#10b981', category: 'Naturel' },
  { name: 'Émeraude', value: '#059669', category: 'Élégant' },
  { name: 'Cyan', value: '#06b6d4', category: 'Moderne' },
  { name: 'Bleu foncé', value: '#1e40af', category: 'Corporate' },
  { name: 'Gris', value: '#6b7280', category: 'Neutre' },
];

export function getTemplateById(id: string): TemplateConfig | undefined {
  return TEMPLATES.find((t) => t.id === id);
}