// components/resume/EducationSection.tsx
'use client';

import React, { useState } from 'react';
import { Plus, GraduationCap, Edit, Trash2, Calendar, School } from 'lucide-react';
import { Modal } from '@/components/ui/modal';

interface Education {
  id: string;
  school: string;
  degree: string;
  field?: string | null;
  startDate: string;
  endDate?: string | null;
  description?: string | null;
}

interface EducationSectionProps {
  resumeId: string;
  educations: Education[];
  onUpdate: () => void;
}

export const EducationSection = ({
  resumeId,
  educations,
  onUpdate,
}: EducationSectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);

  const handleAdd = () => {
    setEditingEducation(null);
    setIsModalOpen(true);
  };

  const handleEdit = (education: Education) => {
    setEditingEducation(education);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) {
      return;
    }

    try {
      const response = await fetch(`/api/resumes/${resumeId}/educations/${id}`, {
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
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Formations</h3>
            <p className="text-sm text-base-content/60">
              {educations.length} formation{educations.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <button onClick={handleAdd} className="btn btn-secondary btn-sm gap-2">
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      {/* Liste des formations */}
      {educations.length > 0 ? (
        <div className="space-y-3">
          {educations.map((edu) => (
            <div
              key={edu.id}
              className="card bg-base-100 border border-base-300 hover:border-secondary/30 transition-colors"
            >
              <div className="card-body p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-lg truncate">{edu.degree}</h4>
                    {edu.field && (
                      <p className="text-sm text-base-content/70">{edu.field}</p>
                    )}
                    <div className="flex items-center gap-2 text-base-content/70 mt-1">
                      <School className="w-4 h-4" />
                      <span className="text-sm">{edu.school}</span>
                    </div>
                    <div className="flex items-center gap-2 text-base-content/50 mt-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">
                        {formatDate(edu.startDate)} -{' '}
                        {edu.endDate ? formatDate(edu.endDate) : 'Présent'}
                      </span>
                    </div>
                    {edu.description && (
                      <p className="text-sm text-base-content/70 mt-3 line-clamp-2">
                        {edu.description}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleEdit(edu)}
                      className="btn btn-ghost btn-sm btn-circle"
                      type="button"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(edu.id)}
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
            <GraduationCap className="w-12 h-12 text-base-content/20 mb-3" />
            <p className="text-base-content/60">Aucune formation ajoutée</p>
            <button onClick={handleAdd} className="btn btn-secondary btn-sm gap-2 mt-4">
              <Plus className="w-4 h-4" />
              Ajouter une formation
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      <EducationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resumeId={resumeId}
        education={editingEducation}
        onSuccess={() => {
          setIsModalOpen(false);
          onUpdate();
        }}
      />
    </div>
  );
};

// Modal pour ajouter/éditer une formation
interface EducationModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeId: string;
  education: Education | null;
  onSuccess: () => void;
}

const EducationModal = ({
  isOpen,
  onClose,
  resumeId,
  education,
  onSuccess,
}: EducationModalProps) => {
  const [formData, setFormData] = useState({
    school: education?.school || '',
    degree: education?.degree || '',
    field: education?.field || '',
    startDate: education?.startDate
      ? new Date(education.startDate).toISOString().split('T')[0]
      : '',
    endDate: education?.endDate
      ? new Date(education.endDate).toISOString().split('T')[0]
      : '',
    description: education?.description || '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = education
        ? `/api/resumes/${resumeId}/educations/${education.id}`
        : `/api/resumes/${resumeId}/educations`;

      const method = education ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          endDate: formData.endDate || null,
          field: formData.field || null,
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
      title={education ? 'Modifier la formation' : 'Ajouter une formation'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Diplôme */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">
              Diplôme <span className="text-error">*</span>
            </span>
          </label>
          <input
            type="text"
            value={formData.degree}
            onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
            placeholder="Ex: Master en Informatique"
            className="input input-bordered"
            required
          />
        </div>

        {/* Domaine d'études */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Domaine d&apos;études</span>
          </label>
          <input
            type="text"
            value={formData.field}
            onChange={(e) => setFormData({ ...formData, field: e.target.value })}
            placeholder="Ex: Intelligence Artificielle"
            className="input input-bordered"
          />
        </div>

        {/* École */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">
              École / Université <span className="text-error">*</span>
            </span>
          </label>
          <input
            type="text"
            value={formData.school}
            onChange={(e) => setFormData({ ...formData, school: e.target.value })}
            placeholder="Ex: Université de Paris"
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
            />
          </div>
        </div>

        {/* Description */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Description</span>
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Cours principaux, projets, mentions..."
            className="textarea textarea-bordered h-24"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end pt-4">
          <button type="button" onClick={onClose} className="btn btn-ghost">
            Annuler
          </button>
          <button type="submit" className="btn btn-secondary" disabled={isLoading}>
            {isLoading ? (
              <span className="loading loading-spinner"></span>
            ) : education ? (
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