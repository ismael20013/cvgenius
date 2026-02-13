'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

const NewResumePage = () => {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Veuillez entrer un titre pour votre CV');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/resumes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la création');
      }

      const resume = await response.json();
      router.push(`/dashboard/resumes/${resume.id}/edit`);
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la création du CV');
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/resumes"
          className="btn btn-ghost btn-sm gap-2 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Link>
        <h1 className="text-3xl font-bold text-base-content">
          Créer un nouveau CV
        </h1>
        <p className="text-base-content/60 mt-2">
          Commencez par donner un titre à votre CV
        </p>
      </div>

      {/* Form Card */}
      <div className="card bg-base-100 shadow-xl border border-base-300">
        <div className="card-body">
          <form onSubmit={handleCreate} className="space-y-6">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <FileText className="w-10 h-10 text-primary" />
              </div>
            </div>

            {/* Title Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Titre du CV <span className="text-error">*</span>
                </span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: CV Développeur Full Stack, CV Marketing Digital..."
                className="input input-bordered w-full"
                disabled={isLoading}
                autoFocus
                maxLength={100}
              />
              <label className="label">
                <span className="label-text-alt text-base-content/50">
                  Ce titre vous aidera à identifier votre CV
                </span>
                <span className="label-text-alt text-base-content/50">
                  {title.length}/100
                </span>
              </label>
            </div>

            {/* Suggestions */}
            <div className="bg-base-200 p-4 rounded-lg">
              <p className="text-sm font-semibold mb-2">💡 Suggestions :</p>
              <div className="flex flex-wrap gap-2">
                {[
                  'CV Développeur Web',
                  'CV Marketing',
                  'CV Designer',
                  'CV Commercial',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setTitle(suggestion)}
                    className="badge badge-outline hover:badge-primary cursor-pointer"
                    disabled={isLoading}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="card-actions justify-end pt-4">
              <Link
                href="/dashboard/resumes"
                className="btn btn-ghost"
              >
                Annuler
              </Link>
              <button
                type="submit"
                className="btn btn-primary gap-2"
                disabled={isLoading || !title.trim()}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Création...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    Créer le CV
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Info Card */}
      <div className="alert alert-info mt-6">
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
        <span>
          Après la création, vous pourrez ajouter vos informations personnelles,
          expériences et formations.
        </span>
      </div>
    </div>
  );
};

export default NewResumePage;