'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Plus,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Download,
  Copy,
  Eye,
  Search,
  Filter
} from 'lucide-react';

interface Resume {
  id: string;
  title: string;
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  templateId: string;
  colorTheme: string;
  createdAt: string;
  updatedAt: string;
}

const ResumesPage = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await fetch('/api/resumes');
      if (!response.ok) throw new Error('Erreur lors du chargement');
      const data = await response.json();
      setResumes(data);
    } catch (error) {
      console.error(error);
      alert('Erreur lors du chargement des CV');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer "${title}" ?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/resumes/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Erreur lors de la suppression');

      setResumes(resumes.filter(resume => resume.id !== id));
      alert('CV supprimé avec succès');
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression du CV');
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      // TODO: Implémenter la duplication
      alert('Fonctionnalité de duplication à venir');
    } catch (error) {
      console.error(error);
    }
  };

  const filteredResumes = resumes.filter(resume =>
    resume.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resume.jobTitle?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "aujourd'hui";
    if (diffDays === 1) return 'hier';
    if (diffDays < 7) return `il y a ${diffDays} jours`;
    if (diffDays < 30) return `il y a ${Math.floor(diffDays / 7)} semaines`;
    return date.toLocaleDateString('fr-FR');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Mes CV</h1>
          <p className="text-base-content/60 mt-1">
            {resumes.length} CV {resumes.length > 1 ? 'créés' : 'créé'}
          </p>
        </div>
        <Link href="/dashboard/resumes/new" className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          Nouveau CV
        </Link>
      </div>

      {/* Filters */}
      {resumes.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
            <input
              type="text"
              placeholder="Rechercher un CV..."
              className="input input-bordered w-full pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="btn btn-outline gap-2">
            <Filter className="w-4 h-4" />
            Filtres
          </button>
        </div>
      )}

      {/* Resumes Grid */}
      {filteredResumes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResumes.map((resume) => (
            <div
              key={resume.id}
              className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow border border-base-300 relative group"
            >
              {/* Preview Area */}
              <Link href={`/dashboard/resumes/${resume.id}/edit`}>
                <figure className="px-4 pt-4">
                  <div className="w-full aspect-[210/297] bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-base-300 flex items-center justify-center relative overflow-hidden hover:border-primary/30 transition-colors">
                    <FileText className="w-16 h-16 text-base-content/10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
                  </div>
                </figure>
              </Link>

              {/* Card Body */}
              <div className="card-body p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="card-title text-base font-bold truncate">
                      {resume.title}
                    </h3>
                    {resume.jobTitle && (
                      <p className="text-sm text-base-content/70 truncate">
                        {resume.jobTitle}
                      </p>
                    )}
                    <p className="text-xs text-base-content/50 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3" />
                      Modifié {formatDate(resume.updatedAt)}
                    </p>
                  </div>

                  {/* Menu Dropdown */}
                  <div className="dropdown dropdown-end">
                    <button
                      tabIndex={0}
                      className="btn btn-ghost btn-sm btn-circle opacity-0 group-hover:opacity-100 transition-opacity"
                      type="button"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    <ul
                      tabIndex={0}
                      className="dropdown-content z-10 menu p-2 shadow-lg bg-base-100 rounded-box w-52 border border-base-300 mt-2"
                    >
                      <li>
                        <Link href={`/dashboard/resumes/${resume.id}/edit`}>
                          <Edit className="w-4 h-4" />
                          Modifier
                        </Link>
                      </li>
                      <li>
                        <button type="button">
                          <Eye className="w-4 h-4" />
                          Prévisualiser
                        </button>
                      </li>
                      <li>
                        <button type="button"
                             
                           onClick={async () => {
      // Télécharger le CV
      const response = await fetch(`/api/resumes/${resume.id}`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${resume.title ?? 'resume'}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }}
                        >
                          <Download className="w-4 h-4" />
                          Télécharger PDF
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(resume.id)}
                        >
                          <Copy className="w-4 h-4" />
                          Dupliquer
                        </button>
                      </li>
                      <li className="border-t border-base-300 mt-2 pt-2">
                        <button
                          type="button"
                          className="text-error"
                          onClick={() => handleDelete(resume.id, resume.title)}
                        >
                          <Trash2 className="w-4 h-4" />
                          Supprimer
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Badge Template */}
                <div className="flex gap-2 mt-3">
                  <div className="badge badge-sm badge-outline">
                    {resume.templateId}
                  </div>
                  <div
                    className="badge badge-sm"
                    style={{ backgroundColor: resume.colorTheme }}
                  >
                    <span className="text-white text-xs">●</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Carte pour créer un nouveau CV */}
          <Link
            href="/dashboard/resumes/new"
            className="card bg-base-100 shadow-md hover:shadow-xl transition-all border-2 border-dashed border-base-300 hover:border-primary/50 cursor-pointer group"
          >
            <div className="card-body items-center justify-center py-16 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                <Plus className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-base-content group-hover:text-primary transition-colors">
                Créer un nouveau CV
              </h3>
              <p className="text-sm text-base-content/50">
                Démarrez en quelques clics
              </p>
            </div>
          </Link>
        </div>
      ) : (
        <EmptyState searchQuery={searchQuery} />
      )}
    </div>
  );
};

// Empty State Component
const EmptyState = ({ searchQuery }: { searchQuery: string }) => {
  if (searchQuery) {
    return (
      <div className="card bg-base-100 shadow-lg border border-base-300">
        <div className="card-body items-center text-center py-16">
          <Search className="w-16 h-16 text-base-content/20 mb-4" />
          <h3 className="text-xl font-bold mb-2">Aucun résultat</h3>
          <p className="text-base-content/60">
            Aucun CV ne correspond à votre recherche &quot;{searchQuery}&quot;
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-lg border-2 border-dashed border-base-300">
      <div className="card-body items-center text-center py-16">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <FileText className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Aucun CV pour le moment</h3>
        <p className="text-base-content/60 max-w-md mb-6">
          Commencez par créer votre premier CV professionnel. C&apos;est rapide,
          facile et vous pouvez le modifier à tout moment.
        </p>
        <Link href="/dashboard/resumes/new" className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          Créer mon premier CV
        </Link>
      </div>
    </div>
  );
};

export default ResumesPage;