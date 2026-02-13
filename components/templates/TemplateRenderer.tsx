// components/templates/TemplateRenderer.tsx
import React from 'react';
import {Modern1}   from './Modern1';
import { Classic } from './Classic';
import { Minimal } from './Minimal';
import { Creative } from './Creative';
import { Professional } from './Professional';
import { Executive } from './Executive';
import { Technical } from './Technical';

interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string | null;
  description?: string | null;
  current: boolean;
}

interface Education {
  id: string;
  school: string;
  degree: string;
  field?: string | null;
  startDate: string;
  endDate?: string | null;
}

interface Skill {
  id: string;
  name: string;
  level?: string | null;
}

interface Project {
  id: string;
  name: string;
  description?: string | null;
  link?: string | null;
}

export interface ResumeData {
  id: string;
  title: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  jobTitle?: string;
  bio?: string;
  profilePic?: string;
  templateId: string;
  colorTheme: string;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
  projects: Project[];
}

interface TemplateRendererProps {
  data: ResumeData;
  scale?: number;
}

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({ data, scale = 1 }) => {
  const renderTemplate = () => {
    switch (data.templateId) {
      case 'modern-1':
        return <Modern1 data={data} />;
      case 'classic':
        return <Classic data={data} />;
      case 'minimal':
        return <Minimal data={data} />;
      case 'creative':
        return <Creative data={data} />;
      case 'professional':
        return <Professional data={data} />;
      case 'executive':
        return <Executive data={data} />;
      case 'technical':
        return <Technical data={data} />;
      default:
        return <Modern1 data={data} />;
    }
  };

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        width: `${100 / scale}%`,
      }}
    >
      {/* Format A4 : 210mm x 297mm = 794px x 1123px à 96 DPI */}
      <div className="w-[794px] h-[1123px] shadow-2xl mx-auto bg-white overflow-hidden">
        {renderTemplate()}
      </div>
    </div>
  );
};