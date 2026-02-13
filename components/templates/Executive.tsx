// components/templates/Executive.tsx
import React from 'react';

interface ResumeData {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  jobTitle?: string;
  bio?: string;
  profilePic?: string;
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
  }>;
  projects: Array<{
    id: string;
    name: string;
    description?: string | null;
  }>;
}

interface ExecutiveProps {
  data: ResumeData;
}

export const Executive: React.FC<ExecutiveProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.getFullYear().toString();
  };

  const primaryColor = data.colorTheme || '#000000';

  return (
    <div className="w-full h-full bg-white text-gray-900 p-12">
      {/* En-tête épuré et élégant */}
      <header className="mb-12 pb-8 border-b border-gray-200">
        <h1 className="text-5xl font-light mb-3 tracking-tight" style={{ color: primaryColor }}>
          {data.firstName || 'Prénom'} <span className="font-semibold">{data.lastName || 'Nom'}</span>
        </h1>
        <p className="text-2xl text-gray-500 font-light mb-6">
          {data.jobTitle || 'Titre professionnel'}
        </p>
        <div className="flex gap-8 text-sm text-gray-600">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.address && <span>{data.address}</span>}
        </div>
      </header>

      {/* Bio executive */}
      {data.bio && (
        <section className="mb-10">
          <h2 className="text-xs uppercase tracking-widest mb-4 font-semibold" style={{ color: primaryColor }}>
            Résumé Exécutif
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg font-light max-w-4xl">
            {data.bio}
          </p>
        </section>
      )}

      {/* Expériences - format executive */}
      {data.experiences.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs uppercase tracking-widest mb-6 font-semibold" style={{ color: primaryColor }}>
            Expérience Professionnelle
          </h2>
          <div className="space-y-8">
            {data.experiences.map((exp) => (
              <div key={exp.id} className="border-l-2 pl-6" style={{ borderColor: primaryColor }}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-light mb-1">{exp.position}</h3>
                    <p className="text-gray-600 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-sm text-gray-400 font-light">
                    {formatDate(exp.startDate)}–{exp.current ? 'Présent' : exp.endDate ? formatDate(exp.endDate) : 'Présent'}
                  </div>
                </div>
                {exp.description && (
                  <p className="text-gray-700 leading-relaxed font-light mt-3">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Formation et compétences côte à côte */}
      <div className="grid grid-cols-2 gap-12">
        {/* Formation */}
        {data.educations.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest mb-4 font-semibold" style={{ color: primaryColor }}>
              Formation
            </h2>
            <div className="space-y-4">
              {data.educations.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-medium">{edu.degree}</h3>
                  {edu.field && <p className="text-sm text-gray-600">{edu.field}</p>}
                  <p className="text-sm text-gray-500 mt-1">{edu.school}</p>
                  <p className="text-xs text-gray-400">
                    {formatDate(edu.startDate)}–{edu.endDate ? formatDate(edu.endDate) : 'Présent'}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Compétences */}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest mb-4 font-semibold" style={{ color: primaryColor }}>
              {`Domaines d'Expertise`}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {data.skills.map((skill) => (
                <div key={skill.id} className="text-sm text-gray-700">
                  • {skill.name}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};