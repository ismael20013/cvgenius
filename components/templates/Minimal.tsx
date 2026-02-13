// components/templates/Minimal.tsx
import React from 'react';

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
  }>;
  projects: Array<{
    id: string;
    name: string;
    description?: string | null;
  }>;
}

interface MinimalProps {
  data: ResumeData;
}

export const Minimal: React.FC<MinimalProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.getFullYear().toString();
  };

  return (
    <div className="w-full h-full bg-white text-gray-900 p-12 font-light">
      {/* En-tête minimaliste */}
      <header className="mb-12">
        <h1 className="text-5xl font-light mb-2 tracking-tight">
          {data.firstName || 'Prénom'} {data.lastName || 'Nom'}
        </h1>
        <p className="text-lg text-gray-500 font-light">{data.jobTitle || 'Titre professionnel'}</p>
        <div className="mt-4 text-sm text-gray-400 space-y-1">
          {data.email && <p>{data.email}</p>}
          {data.phone && <p>{data.phone}</p>}
          {data.address && <p>{data.address}</p>}
        </div>
      </header>

      <div className="space-y-10">
        {/* Bio */}
        {data.bio && (
          <section>
            <p className="text-gray-700 leading-relaxed max-w-2xl">{data.bio}</p>
          </section>
        )}

        {/* Expériences */}
        {data.experiences.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Expérience</h2>
            <div className="space-y-6">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="grid grid-cols-4 gap-8">
                  <div className="text-sm text-gray-400">
                    {formatDate(exp.startDate)}–{exp.current ? 'Maintenant' : exp.endDate ? formatDate(exp.endDate) : 'Maintenant'}
                  </div>
                  <div className="col-span-3">
                    <h3 className="font-medium text-lg mb-1">{exp.position}</h3>
                    <p className="text-gray-600 mb-2">{exp.company}</p>
                    {exp.description && (
                      <p className="text-sm text-gray-500 leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Formation */}
        {data.educations.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Formation</h2>
            <div className="space-y-4">
              {data.educations.map((edu) => (
                <div key={edu.id} className="grid grid-cols-4 gap-8">
                  <div className="text-sm text-gray-400">
                    {formatDate(edu.startDate)}–{edu.endDate ? formatDate(edu.endDate) : 'Maintenant'}
                  </div>
                  <div className="col-span-3">
                    <h3 className="font-medium">{edu.degree}</h3>
                    {edu.field && <p className="text-sm text-gray-600">{edu.field}</p>}
                    <p className="text-sm text-gray-500">{edu.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Compétences */}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Compétences</h2>
            <div className="max-w-2xl">
              <p className="text-gray-600">
                {data.skills.map((skill, index) => (
                  <span key={skill.id}>
                    {skill.name}
                    {index < data.skills.length - 1 && ', '}
                  </span>
                ))}
              </p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};