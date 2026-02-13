// components/templates/Technical.tsx
import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Globe, Terminal } from 'lucide-react';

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

interface TechnicalProps {
  data: ResumeData;
}

export const Technical: React.FC<TechnicalProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  const primaryColor = data.colorTheme || '#10b981';

  // Regrouper les compétences par catégorie (simulation)
  const skillsByCategory = {
    'Languages': data.skills.filter(s => ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust'].some(lang => s.name.includes(lang))),
    'Frontend': data.skills.filter(s => ['React', 'Vue', 'Angular', 'Next', 'HTML', 'CSS', 'Tailwind'].some(fw => s.name.includes(fw))),
    'Backend': data.skills.filter(s => ['Node', 'Express', 'Django', 'FastAPI', 'Spring', 'Laravel'].some(fw => s.name.includes(fw))),
    'Other': data.skills.filter(s => !['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust', 'React', 'Vue', 'Angular', 'Next', 'HTML', 'CSS', 'Tailwind', 'Node', 'Express', 'Django', 'FastAPI', 'Spring', 'Laravel'].some(tech => s.name.includes(tech))),
  };

  return (
    <div className="w-full h-full bg-gray-900 text-gray-100 p-8 font-mono">
      {/* Header style terminal */}
      <header className="mb-8 border-2 rounded-lg p-6" style={{ borderColor: primaryColor }}>
        <div className="flex items-center gap-2 mb-4 text-xs" style={{ color: primaryColor }}>
          <Terminal className="w-4 h-4" />
          <span>~/curriculum-vitae</span>
        </div>
        
        <h1 className="text-4xl font-bold mb-2">
          <span style={{ color: primaryColor }}>$</span> {data.firstName || 'firstName'} {data.lastName || 'lastName'}
        </h1>
        <p className="text-xl text-gray-400 mb-4">
          <span style={{ color: primaryColor }}>&gt;</span> {data.jobTitle || 'Job Title'}
        </p>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          {data.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" style={{ color: primaryColor }} />
              <span className="text-gray-300">{data.email}</span>
            </div>
          )}
          {data.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" style={{ color: primaryColor }} />
              <span className="text-gray-300">{data.phone}</span>
            </div>
          )}
          {data.address && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" style={{ color: primaryColor }} />
              <span className="text-gray-300">{data.address}</span>
            </div>
          )}
        </div>
      </header>

      <div className="grid grid-cols-3 gap-6">
        {/* Colonne principale */}
        <div className="col-span-2 space-y-6">
          {/* Bio */}
          {data.bio && (
            <section className="bg-gray-800 rounded-lg p-4 border-l-4" style={{ borderColor: primaryColor }}>
              <div className="text-xs mb-2" style={{ color: primaryColor }}>
                {'// About Me'}
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{data.bio}</p>
            </section>
          )}

          {/* Expériences */}
          {data.experiences.length > 0 && (
            <section>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span style={{ color: primaryColor }}>{'<'}</span>
                Experience
                <span style={{ color: primaryColor }}>{'/>'}</span>
              </h2>
              <div className="space-y-4">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="bg-gray-800 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold" style={{ color: primaryColor }}>
                          {exp.position}
                        </h3>
                        <p className="text-sm text-gray-400">{exp.company}</p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : exp.endDate ? formatDate(exp.endDate) : 'Present'}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-xs text-gray-300 mt-2 leading-relaxed">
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
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span style={{ color: primaryColor }}>{'{'}</span>
                Projects
                <span style={{ color: primaryColor }}>{'}'}</span>
              </h2>
              <div className="space-y-3">
                {data.projects.map((project) => (
                  <div key={project.id} className="bg-gray-800 rounded-lg p-4">
                    <h3 className="font-bold text-sm" style={{ color: primaryColor }}>
                      {project.name}
                    </h3>
                    {project.description && (
                      <p className="text-xs text-gray-300 mt-1">{project.description}</p>
                    )}
                    {project.link && (
                      <a href={project.link} className="text-xs mt-2 inline-block" style={{ color: primaryColor }}>
                        → {project.link}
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
          {/* Tech Stack */}
          {Object.entries(skillsByCategory).map(([category, skills]) => (
            skills.length > 0 && (
              <section key={category} className="bg-gray-800 rounded-lg p-4">
                <h3 className="text-sm font-bold mb-3" style={{ color: primaryColor }}>
                  {category}
                </h3>
                <div className="flex flex-wrap gap-1">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="text-xs px-2 py-1 bg-gray-700 rounded"
                      style={{ borderLeft: `2px solid ${primaryColor}` }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
            )
          ))}

          {/* Formation */}
          {data.educations.length > 0 && (
            <section className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-sm font-bold mb-3" style={{ color: primaryColor }}>
                Education
              </h3>
              <div className="space-y-3">
                {data.educations.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <div className="font-bold text-gray-300">{edu.degree}</div>
                    {edu.field && <div className="text-gray-400">{edu.field}</div>}
                    <div className="text-gray-500 mt-1">{edu.school}</div>
                    <div className="text-gray-600">
                      {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : 'Present'}
                    </div>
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