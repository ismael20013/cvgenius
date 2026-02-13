// components/templates/Creative.tsx
import React from 'react';
import { Mail, Phone, MapPin, Sparkles, Zap } from 'lucide-react';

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
    level?: string | null;
  }>;
  projects: Array<{
    id: string;
    name: string;
    description?: string | null;
    link?: string | null;
  }>;
}

interface CreativeProps {
  data: ResumeData;
}

export const Creative: React.FC<CreativeProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  const primaryColor = data.colorTheme || '#ec4899';

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 relative overflow-hidden">
      {/* Decorative Background */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: primaryColor }}
      />
      <div 
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: primaryColor }}
      />

      <div className="relative z-10 p-8">
        {/* Header avec design créatif */}
        <header className="mb-8 relative">
          <div className="flex items-start gap-6">
            {data.profilePic && (
              <div 
                className="w-32 h-32 rounded-3xl overflow-hidden border-4 shadow-2xl transform rotate-3 flex-shrink-0"
                style={{ borderColor: primaryColor }}
              >
                <img src={data.profilePic} alt="Profile" className="w-full h-full object-cover transform -rotate-3" />
              </div>
            )}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 mb-2">
                <Sparkles className="w-6 h-6" style={{ color: primaryColor }} />
                <span className="text-sm font-bold uppercase tracking-wider" style={{ color: primaryColor }}>
                  Portfolio Créatif
                </span>
              </div>
              <h1 
                className="text-5xl font-black mb-3 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent"
              >
                {data.firstName || 'Prénom'} {data.lastName || 'Nom'}
              </h1>
              <p className="text-2xl font-light mb-4" style={{ color: primaryColor }}>
                {data.jobTitle || 'Titre professionnel'}
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                {data.email && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow">
                    <Mail className="w-4 h-4" style={{ color: primaryColor }} />
                    {data.email}
                  </div>
                )}
                {data.phone && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow">
                    <Phone className="w-4 h-4" style={{ color: primaryColor }} />
                    {data.phone}
                  </div>
                )}
                {data.address && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow">
                    <MapPin className="w-4 h-4" style={{ color: primaryColor }} />
                    {data.address}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Bio avec style créatif */}
        {data.bio && (
          <section className="mb-8 bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5" style={{ color: primaryColor }} />
              <h2 className="text-xl font-bold">À propos</h2>
            </div>
            <p className="text-gray-700 leading-relaxed italic">{data.bio}</p>
          </section>
        )}

        <div className="grid grid-cols-3 gap-6">
          {/* Colonne principale */}
          <div className="col-span-2 space-y-6">
            {/* Expériences */}
            {data.experiences.length > 0 && (
              <section className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold mb-4" style={{ color: primaryColor }}>
                  Expériences
                </h2>
                <div className="space-y-4">
                  {data.experiences.map((exp, index) => (
                    <div key={exp.id} className="relative pl-6 pb-4 border-l-2 last:pb-0" style={{ borderColor: primaryColor }}>
                      <div 
                        className="absolute w-4 h-4 rounded-full -left-[9px] top-1"
                        style={{ backgroundColor: primaryColor }}
                      />
                      <h3 className="font-bold text-lg">{exp.position}</h3>
                      <p className="text-gray-600 font-medium">{exp.company}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(exp.startDate)} - {exp.current ? 'Présent' : exp.endDate ? formatDate(exp.endDate) : 'Présent'}
                      </p>
                      {exp.description && (
                        <p className="text-sm text-gray-700 mt-2">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projets */}
            {data.projects.length > 0 && (
              <section className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold mb-4" style={{ color: primaryColor }}>
                  Projets Créatifs
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {data.projects.map((project) => (
                    <div key={project.id} className="p-4 border-l-4 bg-gray-50 rounded-r-lg" style={{ borderColor: primaryColor }}>
                      <h3 className="font-bold">{project.name}</h3>
                      {project.description && (
                        <p className="text-sm text-gray-700 mt-1">{project.description}</p>
                      )}
                      {project.link && (
                        <a 
                          href={project.link} 
                          className="text-xs mt-2 inline-block font-medium"
                          style={{ color: primaryColor }}
                        >
                          Voir le projet →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Colonne latérale */}
          <div className="space-y-6">
            {/* Compétences */}
            {data.skills.length > 0 && (
              <section className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-bold mb-4" style={{ color: primaryColor }}>
                  Compétences
                </h2>
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-3 py-1 rounded-full text-xs font-bold text-white shadow-md"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Formation */}
            {data.educations.length > 0 && (
              <section className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-bold mb-4" style={{ color: primaryColor }}>
                  Formation
                </h2>
                <div className="space-y-3">
                  {data.educations.map((edu) => (
                    <div key={edu.id}>
                      <h3 className="font-bold text-sm">{edu.degree}</h3>
                      {edu.field && <p className="text-xs text-gray-600">{edu.field}</p>}
                      <p className="text-xs text-gray-500 mt-1">{edu.school}</p>
                      <p className="text-xs text-gray-400">
                        {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : 'Présent'}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};