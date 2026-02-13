// components/resume/SkillsSection.tsx
'use client';

import React, { useState } from 'react';
import { Plus, Award, Edit, Trash2, X } from 'lucide-react';
import { Modal } from '@/components/ui/modal';

interface Skill {
  id: string;
  name: string;
  level?: string | null;
}

interface SkillsSectionProps {
  resumeId: string;
  skills: Skill[];
  onUpdate: () => void;
}

const SKILL_LEVELS = [
  { value: 'beginner', label: 'Débutant', color: 'badge-error' },
  { value: 'intermediate', label: 'Intermédiaire', color: 'badge-warning' },
  { value: 'advanced', label: 'Avancé', color: 'badge-info' },
  { value: 'expert', label: 'Expert', color: 'badge-success' },
];

export const SkillsSection = ({ resumeId, skills, onUpdate }: SkillsSectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [quickAddName, setQuickAddName] = useState('');
  const [isQuickAdding, setIsQuickAdding] = useState(false);

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickAddName.trim()) return;

    setIsQuickAdding(true);

    try {
      const response = await fetch(`/api/resumes/${resumeId}/skills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: quickAddName.trim() }),
      });

      if (!response.ok) throw new Error('Erreur lors de l\'ajout');

      setQuickAddName('');
      onUpdate();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de l\'ajout');
    } finally {
      setIsQuickAdding(false);
    }
  };

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/resumes/${resumeId}/skills/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Erreur lors de la suppression');

      onUpdate();
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression');
    }
  };

  const getLevelBadge = (level?: string | null) => {
    if (!level) return null;
    const levelInfo = SKILL_LEVELS.find((l) => l.value === level);
    return levelInfo ? (
      <span className={`badge badge-sm ${levelInfo.color}`}>{levelInfo.label}</span>
    ) : null;
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Award className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Compétences</h3>
            <p className="text-sm text-base-content/60">
              {skills.length} compétence{skills.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Ajout rapide */}
      <form onSubmit={handleQuickAdd} className="card bg-base-100 border border-base-300">
        <div className="card-body p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={quickAddName}
              onChange={(e) => setQuickAddName(e.target.value)}
              placeholder="Ajout rapide : tapez une compétence et appuyez sur Entrée"
              className="input input-bordered flex-1"
              disabled={isQuickAdding}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isQuickAdding || !quickAddName.trim()}
            >
              {isQuickAdding ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <Plus className="w-5 h-5" />
              )}
            </button>
          </div>
          <p className="text-xs text-base-content/50 mt-2">
            💡 Astuce : Ajoutez rapidement puis cliquez sur la compétence pour définir le
            niveau
          </p>
        </div>
      </form>

      {/* Liste des compétences */}
      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="badge badge-lg gap-2 p-4 cursor-pointer hover:badge-primary transition-colors"
              onClick={() => handleEdit(skill)}
            >
              <span className="font-medium">{skill.name}</span>
              {getLevelBadge(skill.level)}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(skill.id);
                }}
                className="btn btn-ghost btn-xs btn-circle ml-1"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="card bg-base-100 border-2 border-dashed border-base-300">
          <div className="card-body items-center text-center py-12">
            <Award className="w-12 h-12 text-base-content/20 mb-3" />
            <p className="text-base-content/60">
              Aucune compétence ajoutée. Utilisez l&apos;ajout rapide ci-dessus !
            </p>
          </div>
        </div>
      )}

      {/* Modal */}
      <SkillModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resumeId={resumeId}
        skill={editingSkill}
        onSuccess={() => {
          setIsModalOpen(false);
          onUpdate();
        }}
      />
    </div>
  );
};

// Modal pour éditer une compétence
interface SkillModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeId: string;
  skill: Skill | null;
  onSuccess: () => void;
}

const SkillModal = ({ isOpen, onClose, resumeId, skill, onSuccess }: SkillModalProps) => {
  const [formData, setFormData] = useState({
    name: skill?.name || '',
    level: skill?.level || '',
  });
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    if (skill) {
      setFormData({
        name: skill.name,
        level: skill.level || '',
      });
    }
  }, [skill]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = skill
        ? `/api/resumes/${resumeId}/skills/${skill.id}`
        : `/api/resumes/${resumeId}/skills`;

      const method = skill ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          level: formData.level || null,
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
      title={skill ? 'Modifier la compétence' : 'Ajouter une compétence'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nom */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">
              Nom de la compétence <span className="text-error">*</span>
            </span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ex: React, JavaScript, Communication..."
            className="input input-bordered"
            required
          />
        </div>

        {/* Niveau */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Niveau de maîtrise</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {SKILL_LEVELS.map((level) => (
              <button
                key={level.value}
                type="button"
                onClick={() => setFormData({ ...formData, level: level.value })}
                className={`btn ${
                  formData.level === level.value
                    ? 'btn-primary'
                    : 'btn-outline'
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end pt-4">
          <button type="button" onClick={onClose} className="btn btn-ghost">
            Annuler
          </button>
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? (
              <span className="loading loading-spinner"></span>
            ) : skill ? (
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