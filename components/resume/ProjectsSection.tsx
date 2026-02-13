// components/resume/ProjectsSection.tsx
'use client';

import React, { useState } from 'react';
import { Plus, FolderGit2, Edit, Trash2, ExternalLink } from 'lucide-react';
import { Modal } from '@/components/ui/modal';

interface Project {
  id: string;
  name: string;
  description?: string | null;
  link?: string | null;
}

interface ProjectsSectionProps {
  resumeId: string;
  projects: Project[];
  onUpdate: () => void;
}

// MODAL D'ABORD
interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeId: string;
  project: Project | null;
  onSuccess: () => void;
}

const ProjectModal = ({
  isOpen,
  onClose,
  resumeId,
  project,
  onSuccess,
}: ProjectModalProps) => {
  const [formData, setFormData] = useState({
    name: project?.name || '',
    description: project?.description || '',
    link: project?.link || '',
  });
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        description: project.description || '',
        link: project.link || '',
      });
    } else {
      setFormData({
        name: '',
        description: '',
        link: '',
      });
    }
  }, [project, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = project
        ? `/api/resumes/${resumeId}/projects/${project.id}`
        : `/api/resumes/${resumeId}/projects`;

      const method = project ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          description: formData.description || null,
          link: formData.link || null,
        }),
      });

      if (!response.ok) throw new Error('Erreur lors de la sauvegarde');

      onSuccess();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project ? 'Modifier le projet' : 'Ajouter un projet'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">
              Nom du projet <span className="text-error">*</span>
            </span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ex: Application de gestion de tâches"
            className="input input-bordered"
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Description</span>
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Décrivez brièvement le projet, les technologies utilisées..."
            className="textarea textarea-bordered h-32"
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Lien (optionnel)</span>
          </label>
          <input
            type="url"
            value={formData.link}
            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            placeholder="https://github.com/username/project"
            className="input input-bordered"
          />
          <label className="label">
            <span className="label-text-alt text-base-content/50">
              GitHub, site web, démo en ligne, etc.
            </span>
          </label>
        </div>

        <div className="flex gap-3 justify-end pt-4">
          <button type="button" onClick={onClose} className="btn btn-ghost">
            Annuler
          </button>
          <button type="submit" className="btn btn-info" disabled={isLoading}>
            {isLoading ? (
              <span className="loading loading-spinner"></span>
            ) : project ? (
              'Modifier'
            ) : (
              'Ajouter'
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// SECTION ENSUITE
export const ProjectsSection = ({
  resumeId,
  projects,
  onUpdate,
}: ProjectsSectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleAdd = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      return;
    }

    try {
      const response = await fetch(`/api/resumes/${resumeId}/projects/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Erreur lors de la suppression');

      onUpdate();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
            <FolderGit2 className="w-5 h-5 text-info" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Projets</h3>
            <p className="text-sm text-base-content/60">
              {projects.length} projet{projects.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <button onClick={handleAdd} className="btn btn-info btn-sm gap-2">
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      {projects.length > 0 ? (
        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="card bg-base-100 border border-base-300 hover:border-info/30 transition-colors"
            >
              <div className="card-body p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-lg truncate">{project.name}</h4>
                    
                           {project.link ? (
                        
                              <a href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-xs btn-circle"
                          onClick={(e) => e.stopPropagation()}
                        > 
                        
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : null}
                    </div>
                    {project.description ? (
                      <p className="text-sm text-base-content/70 mt-2">
                        {project.description}
                      </p>
                    ) : null}
                    {project.link ? (
                      
                       <a href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-info hover:underline mt-2 inline-block truncate max-w-full"
                      >
                        {project.link}
                      </a>
                    ) : null}
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => handleEdit(project)}
                      className="btn btn-ghost btn-sm btn-circle"
                      type="button"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="btn btn-ghost btn-sm btn-circle text-error"
                      type="button"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card bg-base-100 border-2 border-dashed border-base-300">
          <div className="card-body items-center text-center py-12">
            <FolderGit2 className="w-12 h-12 text-base-content/20 mb-3" />
            <p className="text-base-content/60">Aucun projet ajouté</p>
            <button onClick={handleAdd} className="btn btn-info btn-sm gap-2 mt-4">
              <Plus className="w-4 h-4" />
              Ajouter un projet
            </button>
          </div>
        </div>
      )}

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProject(null);
        }}
        resumeId={resumeId}
        project={editingProject}
        onSuccess={() => {
          setIsModalOpen(false);
          setEditingProject(null);
          onUpdate();
        }}
      />
    </div>
  );
};