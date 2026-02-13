// components/templates/Modern1.tsx
import React from 'react';
import { Mail, Phone, MapPin, Calendar, Briefcase, GraduationCap, Award, FolderGit2 } from 'lucide-react';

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

interface Modern1Props {
  data: ResumeData;
}

export const Modern1: React.FC<Modern1Props> = ({ data }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  const primaryColor = data.colorTheme || '#3b82f6';

  return (
    <div className="w-full h-full bg-white text-gray-900 p-8 font-sans">
      {/* En-tête */}
      <header className="border-b-4 pb-6 mb-6" style={{ borderColor: primaryColor }}>
        <div className="flex items-start gap-6">
          {data.profilePic && (
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 flex-shrink-0" style={{ borderColor: primaryColor }}>
              <img src={data.profilePic} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2" style={{ color: primaryColor }}>
              {data.firstName || 'Prénom'} {data.lastName || 'Nom'}
            </h1>
            <p className="text-xl text-gray-600 mb-4">{data.jobTitle || 'Titre professionnel'}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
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
          </div>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8">
        {/* Colonne principale */}
        <div className="col-span-2 space-y-6">
          {/* Résumé */}
          {data.bio && (
            <section>
              <h2 className="text-2xl font-bold mb-3 flex items-center gap-2" style={{ color: primaryColor }}>
                Profil
              </h2>
              <p className="text-gray-700 leading-relaxed">{data.bio}</p>
            </section>
          )}

          {/* Expériences */}
          {data.experiences.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: primaryColor }}>
                <Briefcase className="w-6 h-6" />
                Expériences professionnelles
              </h2>
              <div className="space-y-4">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="relative pl-6 border-l-2" style={{ borderColor: primaryColor }}>
                    <div className="absolute w-3 h-3 rounded-full -left-[7px] top-1" style={{ backgroundColor: primaryColor }} />
                    <h3 className="font-bold text-lg">{exp.position}</h3>
                    <p className="text-gray-600 font-medium">{exp.company}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(exp.startDate)} - {exp.current ? 'Présent' : exp.endDate ? formatDate(exp.endDate) : 'Présent'}
                    </p>
                    {exp.description && (
                      <p className="text-gray-700 mt-2 text-sm leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projets */}
          {data.projects.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ color: primaryColor }}>
                <FolderGit2 className="w-6 h-6" />
                Projets
              </h2>
              <div className="space-y-3">
                {data.projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="font-bold">{project.name}</h3>
                    {project.description && (
                      <p className="text-sm text-gray-700 mt-1">{project.description}</p>
                    )}
                    {project.link && (
                      <a href={project.link} className="text-sm mt-1 inline-block" style={{ color: primaryColor }}>
                        {project.link}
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
          {/* Formation */}
          {data.educations.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ color: primaryColor }}>
                <GraduationCap className="w-5 h-5" />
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

          {/* Compétences */}
          {data.skills.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ color: primaryColor }}>
                <Award className="w-5 h-5" />
                Compétences
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="px-3 py-1 rounded-full text-xs font-medium text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};