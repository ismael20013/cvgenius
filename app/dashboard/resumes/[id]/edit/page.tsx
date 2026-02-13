// app/dashboard/resumes/[id]/edit/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { PreviewModal } from '@/components/resume/PreviewModal';
import { SendEmailButton } from '@/components/resume/SendEmailButton';


import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  Eye,
  Download,
  User,
  Briefcase,
  GraduationCap,
  Award,
  FolderGit2,
  Loader2,
  Upload,
  X,
  Palette,
} from 'lucide-react';
import Link from 'next/link';

// Import des sections
import { ExperienceSection } from '@/components/resume/ExperienceSection';
import { EducationSection } from '@/components/resume/EducationSection';
import { SkillsSection } from '@/components/resume/SkillsSection';
import { ProjectsSection } from '@/components/resume/ProjectsSection';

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
  description?: string | null;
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

interface ResumeData {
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





const EditResumePage = () => {
  const params = useParams();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    fetchResume();
  }, [params.id]);

  const fetchResume = async () => {
    try {
      const response = await fetch(`/api/resumes/${params.id}`);

      if (!response.ok) {
        throw new Error('CV non trouvé');
      }

      const data = await response.json();
      setResume(data);
    } catch (error) {
      console.error(error);
      alert('Erreur lors du chargement du CV');
      router.push('/dashboard/resumes');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!resume) return;

    setIsSaving(true);

    try {
      const response = await fetch(`/api/resumes/${params.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: resume.title,
          firstName: resume.firstName,
          lastName: resume.lastName,
          email: resume.email,
          phone: resume.phone,
          address: resume.address,
          jobTitle: resume.jobTitle,
          bio: resume.bio,
          profilePic: resume.profilePic,
          templateId: resume.templateId,
          colorTheme: resume.colorTheme,
        }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la sauvegarde');
      }

      // Toast notification
      const toast = document.createElement('div');
      toast.className = 'toast toast-top toast-end z-50';
      toast.innerHTML = `
        <div class="alert alert-success">
          <span>✓ CV sauvegardé avec succès</span>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = (field: keyof ResumeData, value: string) => {
    setResume((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Vérifier la taille du fichier (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('La taille de l\'image ne doit pas dépasser 5MB');
      return;
    }

    // TODO: Upload vers un service cloud (Cloudinary, S3, etc.)
    // Pour l'instant, on utilise data URL
    const reader = new FileReader();
    reader.onloadend = () => {
      updateField('profilePic', reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="text-center py-12">
        <p className="text-base-content/60">CV non trouvé</p>
      </div>
    );
  }

  const tabs = [
    { id: 'personal', label: 'Informations', icon: User },
    { id: 'experience', label: 'Expériences', icon: Briefcase, count: resume.experiences.length },
    { id: 'education', label: 'Formations', icon: GraduationCap, count: resume.educations.length },
    { id: 'skills', label: 'Compétences', icon: Award, count: resume.skills.length },
    { id: 'projects', label: 'Projets', icon: FolderGit2, count: resume.projects.length },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">


          <Link
            href="/dashboard/resumes"
            className="btn btn-ghost btn-sm btn-circle"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-base-content">
              {resume.title}
            </h1>
            <p className="text-sm text-base-content/60 mt-1">
              Modifiez les informations de votre CV
            </p>
          </div>


        </div>

        <div className="flex gap-2">


          {/*code ajouter*/}
   <Link
    href={`/dashboard/resumes/${params.id}/customize`}
    className="btn btn-outline btn-sm gap-2"
  >
    <Palette className="w-4 h-4" />
    <span className="hidden sm:inline">Personnaliser</span>
  </Link>
        {/*code ajouter*/}

          <button className="btn btn-outline btn-sm gap-2"
          onClick={() => setIsPreviewOpen(true)}
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Aperçu</span>
          </button>
          {/* Bouton d'envoi par email */}
  <SendEmailButton 
    resumeId={resume.id}
    userEmail={resume.email}
  />

  <button
    onClick={handleSave}
    disabled={isSaving}
    className="btn btn-primary btn-sm gap-2"
  >
    {isSaving ? (
      <>
        <Loader2 className="w-4 h-4 animate-spin" />
        Sauvegarde...
      </>
    ) : (
      <>
        <Save className="w-4 h-4" />
        Sauvegarder
      </>
    )}
  </button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="stats shadow bg-base-100 border border-base-300">
        <div className="stat">
          <div className="stat-title">Complétude du CV</div>
          <div className="stat-value text-primary">
            {Math.round(
              ((resume.firstName ? 1 : 0) +
                (resume.lastName ? 1 : 0) +
                (resume.email ? 1 : 0) +
                (resume.jobTitle ? 1 : 0) +
                (resume.bio ? 1 : 0) +
                (resume.experiences.length > 0 ? 1 : 0) +
                (resume.educations.length > 0 ? 1 : 0) +
                (resume.skills.length > 0 ? 1 : 0)) /
                8
            ) * 100}
            %
          </div>
          <div className="stat-desc">
            {resume.experiences.length + resume.educations.length + resume.skills.length + resume.projects.length} éléments ajoutés
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-boxed bg-base-200 p-1 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab gap-2 whitespace-nowrap ${
                activeTab === tab.id ? 'tab-active' : ''
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span className="badge badge-sm badge-primary">{tab.count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body">
              {activeTab === 'personal' && (
                <PersonalInfoForm
                  resume={resume}
                  updateField={updateField}
                  onImageUpload={handleImageUpload}
                />
              )}
              {activeTab === 'experience' && (
                <ExperienceSection
                  resumeId={resume.id}
                  experiences={resume.experiences}
                  onUpdate={fetchResume}
                />
              )}
              {activeTab === 'education' && (
                <EducationSection
                  resumeId={resume.id}
                  educations={resume.educations}
                  onUpdate={fetchResume}
                />
              )}
              {activeTab === 'skills' && (
                <SkillsSection
                  resumeId={resume.id}
                  skills={resume.skills}
                  onUpdate={fetchResume}
                />
              )}
              {activeTab === 'projects' && (
                <ProjectsSection
                  resumeId={resume.id}
                  projects={resume.projects}
                  onUpdate={fetchResume}
                />
              )}
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow-xl border border-base-300 sticky top-6">
            <div className="card-body">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Aperçu rapide
              </h3>
              <div className="space-y-4">
                {resume.profilePic && (
                  <div className="avatar">
                    <div className="w-24 h-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                      <img src={resume.profilePic} alt="Profile" />
                    </div>
                  </div>
                )}
                <div>
                  <p className="font-bold text-lg">
                    {resume.firstName || 'Prénom'} {resume.lastName || 'Nom'}
                  </p>
                  <p className="text-sm text-base-content/70">
                    {resume.jobTitle || 'Titre professionnel'}
                  </p>
                </div>
                {resume.email && (
                  <p className="text-sm text-base-content/60 flex items-center gap-2">
                    <span>✉️</span> {resume.email}
                  </p>
                )}
                {resume.phone && (
                  <p className="text-sm text-base-content/60 flex items-center gap-2">
                    <span>📱</span> {resume.phone}
                  </p>
                )}
                {resume.address && (
                  <p className="text-sm text-base-content/60 flex items-center gap-2">
                    <span>📍</span> {resume.address}
                  </p>
                )}

                <div className="divider"></div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="stat bg-base-200 rounded-lg p-3">
                    <div className="stat-title text-xs">Expériences</div>
                    <div className="stat-value text-2xl text-primary">
                      {resume.experiences.length}
                    </div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-3">
                    <div className="stat-title text-xs">Formations</div>
                    <div className="stat-value text-2xl text-secondary">
                      {resume.educations.length}
                    </div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-3">
                    <div className="stat-title text-xs">Compétences</div>
                    <div className="stat-value text-2xl text-accent">
                      {resume.skills.length}
                    </div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-3">
                    <div className="stat-title text-xs">Projets</div>
                    <div className="stat-value text-2xl text-info">
                      {resume.projects.length}
                    </div>
                  </div>
                </div>

                {/* Color Theme */}
                <div>
                  <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    Thème de couleur
                  </p>
                  <div className="flex gap-2">
                    {['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'].map(
                      (color) => (
                        <button
                          key={color}
                          onClick={() => updateField('colorTheme', color)}
                          className={`w-8 h-8 rounded-full border-2 transition-transform ${
                            resume.colorTheme === color
                              ? 'border-base-content scale-110'
                              : 'border-base-300 hover:scale-105'
                          }`}
                          style={{ backgroundColor: color }}
                          type="button"
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Personal Info Form Component
interface PersonalInfoFormProps {
  resume: ResumeData;
  updateField: (field: keyof ResumeData, value: string) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PersonalInfoForm = ({
  resume,
  updateField,
  onImageUpload,
}: PersonalInfoFormProps) => { const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
     <>
    <div className="space-y-6">
      <h3 className="text-xl font-bold flex items-center gap-2">
        <User className="w-6 h-6" />
        Informations personnelles
      </h3>

      {/* Photo de profil */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Photo de profil</span>
        </label>
        <div className="flex items-center gap-4">
          {resume.profilePic ? (
            <div className="avatar">
              <div className="w-24 h-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img src={resume.profilePic} alt="Profile" />
              </div>
            </div>
          ) : (
            <div className="w-24 h-24 rounded-full bg-base-200 flex items-center justify-center">
              <User className="w-12 h-12 text-base-content/20" />
            </div>
          )}
          <div className="space-y-2">
            <label htmlFor="profilePic" className="btn btn-sm btn-outline gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              Choisir une photo
            </label>
            <input
              type="file"
              id="profilePic"
              accept="image/*"
              onChange={onImageUpload}
              className="hidden"
            />
            {resume.profilePic && (
              <button
                type="button"
                onClick={() => updateField('profilePic', '')}
                className="btn btn-ghost btn-sm gap-1 text-error block"
              >
                <X className="w-4 h-4" />
                Supprimer
              </button>
            )}
            <p className="text-xs text-base-content/50">JPG, PNG ou GIF (max. 5MB)</p>
          </div>
        </div>
      </div>

      {/* Titre du CV */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Titre du CV</span>
        </label>
        <input
          type="text"
          value={resume.title}
          onChange={(e) => updateField('title', e.target.value)}
          className="input input-bordered"
          placeholder="Ex: CV Développeur Full Stack"
        />
      </div>

      {/* Nom et Prénom */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Prénom</span>
          </label>
          <input
            type="text"
            value={resume.firstName || ''}
            onChange={(e) => updateField('firstName', e.target.value)}
            className="input input-bordered"
            placeholder="Jean"
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Nom</span>
          </label>
          <input
            type="text"
            value={resume.lastName || ''}
            onChange={(e) => updateField('lastName', e.target.value)}
            className="input input-bordered"
            placeholder="Dupont"
          />
        </div>
      </div>

      {/* Titre professionnel */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Titre professionnel</span>
        </label>
        <input
          type="text"
          value={resume.jobTitle || ''}
          onChange={(e) => updateField('jobTitle', e.target.value)}
          className="input input-bordered"
          placeholder="Ex: Développeur Full Stack Senior"
        />
      </div>

      {/* Email et Téléphone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Email</span>
          </label>
          <input
            type="email"
            value={resume.email || ''}
            onChange={(e) => updateField('email', e.target.value)}
            className="input input-bordered"
            placeholder="jean.dupont@email.com"
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Téléphone</span>
          </label>
          <input
            type="tel"
            value={resume.phone || ''}
            onChange={(e) => updateField('phone', e.target.value)}
            className="input input-bordered"
            placeholder="+33 6 12 34 56 78"
          />
        </div>
      </div>

      {/* Adresse */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Adresse</span>
        </label>
        <input
          type="text"
          value={resume.address || ''}
          onChange={(e) => updateField('address', e.target.value)}
          className="input input-bordered"
          placeholder="123 Rue de la Paix, 75001 Paris, France"
        />
      </div>

      {/* Bio */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-semibold">Résumé professionnel</span>
        </label>
        <textarea
          value={resume.bio || ''}
          onChange={(e) => updateField('bio', e.target.value)}
          className="textarea textarea-bordered h-32"
          placeholder="Décrivez brièvement votre profil, vos compétences clés et vos objectifs professionnels..."
        />
        <label className="label">
          <span className="label-text-alt text-base-content/50">
            Ce résumé apparaîtra en haut de votre CV
          </span>
        </label>
      </div>
    </div>

       {resume && (
  <PreviewModal
    isOpen={isPreviewOpen}
    onClose={() => setIsPreviewOpen(false)}
    resumeData={resume}
  />
)}   
</> 

  );
};

export default EditResumePage;