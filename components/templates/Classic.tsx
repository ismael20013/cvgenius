// components/templates/Classic.tsx
import React from 'react';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';

interface ResumeData {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  jobTitle?: string;
  bio?: string;
  colorTheme: string;
  experiences: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate?: string | null;
    description?: string | null;
    current: boolean;
  }>;
  educations: Array<{
    id: string;
    school: string;
    degree: string;
    field?: string | null;
    startDate: string;
    endDate?: string | null;
  }>;
  skills: Array<{
    id: string;
    name: string;
    level?: string | null;
  }>;
  projects: Array<{
    id: string;
    name: string;
    description?: string | null;
    link?: string | null;
  }>;
}

interface ClassicProps {
  data: ResumeData;
}

export const Classic: React.FC<ClassicProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  const primaryColor = data.colorTheme || '#1e40af';

  return (
    <div className="w-full h-full bg-white text-gray-900 p-8 font-serif">
      {/* En-tête centré */}
      <header className="text-center border-b-2 border-gray-300 pb-6 mb-6">
        <h1 className="text-4xl font-bold mb-2 uppercase tracking-wide" style={{ color: primaryColor }}>
          {data.firstName || 'Prénom'} {data.lastName || 'Nom'}
        </h1>
        <p className="text-xl text-gray-600 mb-4 italic">{data.jobTitle || 'Titre professionnel'}</p>
        <div className="flex justify-center flex-wrap gap-4 text-sm text-gray-600">
          {data.email && (
            <div className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              {data.email}
            </div>
          )}
          {data.phone && (
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              {data.phone}
            </div>
          )}
          {data.address && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {data.address}
            </div>
          )}
        </div>
      </header>

      {/* Contenu en une seule colonne */}
      <div className="space-y-6">
        {/* Résumé */}
        {data.bio && (
          <section>
            <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b pb-2" style={{ borderColor: primaryColor, color: primaryColor }}>
              Résumé professionnel
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify">{data.bio}</p>
          </section>
        )}

        {/* Expériences */}
        {data.experiences.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b pb-2" style={{ borderColor: primaryColor, color: primaryColor }}>
              Expérience professionnelle
            </h2>
            <div className="space-y-4">
              {data.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg">{exp.position}</h3>
                      <p className="text-gray-600 italic">{exp.company}</p>
                    </div>
                    <p className="text-sm text-gray-500">
                      {formatDate(exp.startDate)} - {exp.current ? 'Présent' : exp.endDate ? formatDate(exp.endDate) : 'Présent'}
                    </p>
                  </div>
                  {exp.description && (
                    <p className="text-gray-700 mt-2 text-sm leading-relaxed">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Formation */}
        {data.educations.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b pb-2" style={{ borderColor: primaryColor, color: primaryColor }}>
              Formation
            </h2>
            <div className="space-y-3">
              {data.educations.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold">{edu.degree}</h3>
                    {edu.field && <p className="text-sm text-gray-600">{edu.field}</p>}
                    <p className="text-sm text-gray-500 italic">{edu.school}</p>
                  </div>
                  <p className="text-sm text-gray-500">
                    {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : 'Présent'}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Compétences */}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b pb-2" style={{ borderColor: primaryColor, color: primaryColor }}>
              Compétences
            </h2>
            <p className="text-gray-700">
              {data.skills.map((skill, index) => (
                <span key={skill.id}>
                  {skill.name}
                  {index < data.skills.length - 1 && ' • '}
                </span>
              ))}
            </p>
          </section>
        )}

        {/* Projets */}
        {data.projects.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b pb-2" style={{ borderColor: primaryColor, color: primaryColor }}>
              Projets
            </h2>
            <div className="space-y-3">
              {data.projects.map((project) => (
                <div key={project.id}>
                  <h3 className="font-bold">{project.name}</h3>
                  {project.description && (
                    <p className="text-sm text-gray-700 mt-1">{project.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};