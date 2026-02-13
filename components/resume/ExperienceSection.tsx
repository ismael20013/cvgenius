// components/resume/ExperienceSection.tsx
'use client';

import React, { useState } from 'react';
import { Plus, Briefcase, Edit, Trash2, Calendar, Building } from 'lucide-react';
import { Modal } from '@/components/ui/modal';

interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string | null;
  description?: string | null;
  current: boolean;
}

interface ExperienceSectionProps {
  resumeId: string;
  experiences: Experience[];
  onUpdate: () => void;
}

export const ExperienceSection = ({
  resumeId,
  experiences,
  onUpdate,
}: ExperienceSectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);

  const handleAdd = () => {
    setEditingExperience(null);
    setIsModalOpen(true);
  };

  const handleEdit = (experience: Experience) => {
    setEditingExperience(experience);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette expérience ?')) {
      return;
    }

    try {
      const response = await fetch(`/api/resumes/${resumeId}/experiences/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Erreur lors de la suppression');

      onUpdate();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Expériences professionnelles</h3>
            <p className="text-sm text-base-content/60">
              {experiences.length} expérience{experiences.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <button onClick={handleAdd} className="btn btn-primary btn-sm gap-2">
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      {/* Liste des expériences */}
      {experiences.length > 0 ? (
        <div className="space-y-3">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="card bg-base-100 border border-base-300 hover:border-primary/30 transition-colors"
            >
              <div className="card-body p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-lg truncate">{exp.position}</h4>
                    <div className="flex items-center gap-2 text-base-content/70 mt-1">
                      <Building className="w-4 h-4" />
                      <span className="text-sm">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2 text-base-content/50 mt-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">
                        {formatDate(exp.startDate)} -{' '}
                        {exp.current ? (
                          <span className="badge badge-primary badge-sm">Actuel</span>
                        ) : exp.endDate ? (
                          formatDate(exp.endDate)
                        ) : (
                          'Présent'
                        )}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-base-content/70 mt-3 line-clamp-2">
                        {exp.description}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleEdit(exp)}
                      className="btn btn-ghost btn-sm btn-circle"
                      type="button"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(exp.id)}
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
            <Briefcase className="w-12 h-12 text-base-content/20 mb-3" />
            <p className="text-base-content/60">Aucune expérience ajoutée</p>
            <button onClick={handleAdd} className="btn btn-primary btn-sm gap-2 mt-4">
              <Plus className="w-4 h-4" />
              Ajouter une expérience
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      <ExperienceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resumeId={resumeId}
        experience={editingExperience}
        onSuccess={() => {
          setIsModalOpen(false);
          onUpdate();
        }}
      />
    </div>
  );
};

// Modal pour ajouter/éditer une expérience
interface ExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeId: string;
  experience: Experience | null;
  onSuccess: () => void;
}

const ExperienceModal = ({
  isOpen,
  onClose,
  resumeId,
  experience,
  onSuccess,
}: ExperienceModalProps) => {
  const [formData, setFormData] = useState({
    company: experience?.company || '',
    position: experience?.position || '',
    startDate: experience?.startDate
      ? new Date(experience.startDate).toISOString().split('T')[0]
      : '',
    endDate: experience?.endDate
      ? new Date(experience.endDate).toISOString().split('T')[0]
      : '',
    description: experience?.description || '',
    current: experience?.current || false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = experience
        ? `/api/resumes/${resumeId}/experiences/${experience.id}`
        : `/api/resumes/${resumeId}/experiences`;

      const method = experience ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          endDate: formData.current ? null : formData.endDate || null,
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
      title={experience ? 'Modifier l\'expérience' : 'Ajouter une expérience'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Poste */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">
              Poste <span className="text-error">*</span>
            </span>
          </label>
          <input
            type="text"
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            placeholder="Ex: Développeur Full Stack"
            className="input input-bordered"
            required
          />
        </div>

        {/* Entreprise */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">
              Entreprise <span className="text-error">*</span>
            </span>
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Ex: Google"
            className="input input-bordered"
            required
          />
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">
                Date de début <span className="text-error">*</span>
              </span>
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="input input-bordered"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Date de fin</span>
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="input input-bordered"
              disabled={formData.current}
            />
          </div>
        </div>

        {/* Poste actuel */}
        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-3">
            <input
              type="checkbox"
              checked={formData.current}
              onChange={(e) =>
                setFormData({ ...formData, current: e.target.checked, endDate: '' })
              }
              className="checkbox checkbox-primary"
            />
            <span className="label-text">Je travaille actuellement à ce poste</span>
          </label>
        </div>

        {/* Description */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Description</span>
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Décrivez vos responsabilités et réalisations..."
            className="textarea textarea-bordered h-32"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end pt-4">
          <button type="button" onClick={onClose} className="btn btn-ghost">
            Annuler
          </button>
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? (
              <span className="loading loading-spinner"></span>
            ) : experience ? (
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