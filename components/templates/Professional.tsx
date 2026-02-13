// components/templates/Professional.tsx
import React from 'react';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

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

interface ProfessionalProps {
  data: ResumeData;
}

export const Professional: React.FC<ProfessionalProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  const primaryColor = data.colorTheme || '#1e40af';

  return (
    <div className="w-full h-full bg-white text-gray-900">
      {/* Bande latérale colorée */}
      <div className="flex h-full">
        <div className="w-1/3 p-8 text-white" style={{ backgroundColor: primaryColor }}>
          {/* Photo */}
          {data.profilePic && (
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl mx-auto mb-6">
              <img src={data.profilePic} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}

          {/* Contact */}
          <section className="mb-8">
            <h2 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
              CONTACT
            </h2>
            <div className="space-y-3 text-sm">
              {data.email && (
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="break-all">{data.email}</span>
                </div>
              )}
              {data.phone && (
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{data.phone}</span>
                </div>
              )}
              {data.address && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{data.address}</span>
                </div>
              )}
            </div>
          </section>

          {/* Compétences */}
          {data.skills.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
                COMPÉTENCES
              </h2>
              <div className="space-y-2">
                {data.skills.map((skill) => (
                  <div key={skill.id} className="text-sm">
                    <div className="font-medium mb-1">{skill.name}</div>
                    {skill.level && (
                      <div className="w-full bg-white/20 rounded-full h-1.5">
                        <div 
                          className="bg-white rounded-full h-1.5"
                          style={{
                            width: 
                              skill.level === 'expert' ? '100%' :
                              skill.level === 'advanced' ? '75%' :
                              skill.level === 'intermediate' ? '50%' : '25%'
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Formation */}
          {data.educations.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-4 pb-2 border-b-2 border-white/30">
                FORMATION
              </h2>
              <div className="space-y-4 text-sm">
                {data.educations.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold">{edu.degree}</div>
                    {edu.field && <div className="text-white/90">{edu.field}</div>}
                    <div className="text-white/80 text-xs mt-1">{edu.school}</div>
                    <div className="text-white/70 text-xs">
                      {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : 'Présent'}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Contenu principal */}
        <div className="w-2/3 p-8">
          {/* En-tête */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-2" style={{ color: primaryColor }}>
              {data.firstName || 'Prénom'} {data.lastName || 'Nom'}
            </h1>
            <p className="text-xl text-gray-600 font-light">
              {data.jobTitle || 'Titre professionnel'}
            </p>
          </header>

          {/* Profil */}
          {data.bio && (
            <section className="mb-8">
              <h2 className="text-xl font-bold mb-3 uppercase tracking-wide" style={{ color: primaryColor }}>
                Profil professionnel
              </h2>
              <p className="text-gray-700 leading-relaxed text-justify">
                {data.bio}
              </p>
            </section>
          )}

          {/* Expériences */}
          {data.experiences.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold mb-4 uppercase tracking-wide" style={{ color: primaryColor }}>
                Expérience professionnelle
              </h2>
              <div className="space-y-5">
                {data.experiences.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{exp.position}</h3>
                        <p className="text-gray-600 font-medium">{exp.company}</p>
                      </div>
                      <div className="text-sm text-gray-500 text-right">
                        {formatDate(exp.startDate)} - {exp.current ? 'Présent' : exp.endDate ? formatDate(exp.endDate) : 'Présent'}
                      </div>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projets */}
          {data.projects.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4 uppercase tracking-wide" style={{ color: primaryColor }}>
                Projets clés
              </h2>
              <div className="space-y-3">
                {data.projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="font-bold">{project.name}</h3>
                    {project.description && (
                      <p className="text-sm text-gray-700">{project.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};