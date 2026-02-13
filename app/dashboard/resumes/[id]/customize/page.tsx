// app/dashboard/resumes/[id]/customize/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { PreviewModal } from '@/components/resume/PreviewModal';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Eye, Loader2, Save } from 'lucide-react';
import Link from 'next/link';
import { TemplateSelector } from '@/components/templates/TemplateSelector';
import { ResumeData } from '@/components/templates/TemplateRenderer';

const CustomizePage = () => {
  const params = useParams();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [resume, setResume] = useState<ResumeData | null>(null);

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

  const handleTemplateChange = async (templateId: string) => {
    if (!resume) return;

    setIsSaving(true);

    try {
      const response = await fetch(`/api/resumes/${params.id}/template`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ templateId }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la sauvegarde');
      }

      const updatedResume = await response.json();
      setResume({ ...resume, templateId: updatedResume.templateId });

      // Toast notification
      showToast('Template appliqué avec succès !');
    } catch (error) {
      console.error(error);
      alert('Erreur lors du changement de template');
    } finally {
      setIsSaving(false);
    }
  };

  const handleColorChange = async (colorTheme: string) => {
    if (!resume) return;

    setIsSaving(true);

    try {
      const response = await fetch(`/api/resumes/${params.id}/template`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ colorTheme }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la sauvegarde');
      }

      const updatedResume = await response.json();
      setResume({ ...resume, colorTheme: updatedResume.colorTheme });

      // Toast notification
      showToast('Couleur appliquée avec succès !');
    } catch (error) {
      console.error(error);
      alert('Erreur lors du changement de couleur');
    } finally {
      setIsSaving(false);
    }
  };

  const showToast = (message: string) => {
    const toast = document.createElement('div');
    toast.className = 'toast toast-top toast-end z-50';
    toast.innerHTML = `
      <div class="alert alert-success">
        <span>✓ ${message}</span>
      </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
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

  return (
    <>
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href={`/dashboard/resumes/${params.id}/edit`}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-base-content">
              Personnaliser le CV
            </h1>
            <p className="text-sm text-base-content/60 mt-1">
              {resume.title}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/dashboard/resumes/${params.id}/edit`}
            className="btn btn-outline btn-sm"
          >
            {`Retour à l'édition`}
          </Link>
        </div>

        <button
         onClick={() => setIsPreviewOpen(true)}
          className="btn btn-outline btn-sm gap-2"
   >
          <Eye className="w-4 h-4" />
           Aperçu plein écran
       </button>

      </div>

      {/* Info Card */}
      <div className="alert alert-info">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          className="stroke-current shrink-0 w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <div>
          <h3 className="font-bold">Personnalisation du CV</h3>
          <div className="text-xs">
            Choisissez un template et une couleur qui correspondent à votre style professionnel.
            Les modifications sont appliquées en temps réel.
          </div>
        </div>
      </div>

      {/* Saving Indicator */}
      {isSaving && (
        <div className="alert alert-warning">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Sauvegarde en cours...</span>
        </div>
      )}

      {/* Template Selector */}
      <TemplateSelector
        currentTemplate={resume.templateId}
        currentColor={resume.colorTheme}
        resumeData={resume}
        onTemplateChange={handleTemplateChange}
        onColorChange={handleColorChange}
        userPlan="FREE" // TODO: Récupérer le plan de l'utilisateur
      />
    </div>

        {resume && (
  <PreviewModal
    isOpen={isPreviewOpen}
    onClose={() => setIsPreviewOpen(false)}
    resumeData={resume}
  />

  )};
    </>
  );
};

export default CustomizePage;