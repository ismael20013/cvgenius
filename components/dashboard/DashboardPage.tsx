// app/dashboard/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Plus,
  TrendingUp,
  Clock,
  Eye,
  MoreVertical,
  Edit,
  Trash2,
  Download,
  Copy,
  LucideIcon,
  Loader2
} from 'lucide-react';

// Types
interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  isLoading?: boolean;
}

interface Resume {
  id: string;
  title: string;
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  updatedAt: string;
  templateId: string;
  colorTheme: string;
}

interface ResumeCardProps {
  resume: Resume;
  onDelete: (id: string, title: string) => void;
}

interface Stats {
  totalResumes: number;
  resumesThisMonth: number;
  downloads: number;
  views: number;
}

// Composant pour les statistiques
const StatCard = ({ title, value, icon: Icon, trend, isLoading }: StatCardProps) => (
  <div className="stats shadow-sm bg-base-100 border border-base-300">
    <div className="stat">
      <div className="stat-figure text-primary">
        <Icon className="w-8 h-8" />
      </div>
      <div className="stat-title text-base-content/60">{title}</div>
      {isLoading ? (
        <div className="stat-value">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : (
        <>
          <div className="stat-value text-primary text-3xl">{value}</div>
          {trend && (
            <div className="stat-desc text-success flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              {trend}
            </div>
          )}
        </>
      )}
    </div>
  </div>
);

// Composant pour une carte de CV
const ResumeCard = ({ resume, onDelete }: ResumeCardProps) => {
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

  const displayName = resume.firstName && resume.lastName
    ? `${resume.firstName} ${resume.lastName}`
    : resume.title;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow border border-base-300 relative group">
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
                  <Download className="w-4 h-4" />
                  Télécharger PDF
                </button>
              </li>
              <li>
                <button type="button">
                  <Copy className="w-4 h-4" />
                  Dupliquer
                </button>
              </li>
              <li>
                <button type="button">
                  <Eye className="w-4 h-4" />
                  Prévisualiser
                </button>
              </li>
              <li className="border-t border-base-300 mt-2 pt-2">
                <button
                  type="button"
                  className="text-error"
                  onClick={() => onDelete(resume.id, resume.title)}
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
          <div className="badge badge-sm badge-outline">{resume.templateId}</div>
          <div
            className="badge badge-sm"
            style={{ backgroundColor: resume.colorTheme }}
          >
            <span className="text-white text-xs">●</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// État vide quand pas de CV
const EmptyState = () => (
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

// Page principale du Dashboard
const DashboardPage = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    fetchResumes();
    fetchStats();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await fetch('/api/resumes');
      if (!response.ok) throw new Error('Erreur lors du chargement');
      const data = await response.json();
      setResumes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/resumes/stats');
      if (!response.ok) throw new Error('Erreur lors du chargement des stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingStats(false);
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

      // Mettre à jour la liste locale
      setResumes(resumes.filter((resume) => resume.id !== id));

      // Mettre à jour les stats
      if (stats) {
        setStats({
          ...stats,
          totalResumes: stats.totalResumes - 1,
        });
      }

      // Afficher une notification de succès
      const toast = document.createElement('div');
      toast.className = 'toast toast-top toast-end';
      toast.innerHTML = `
        <div class="alert alert-success">
          <span>✓ CV supprimé avec succès</span>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression du CV');
    }
  };

  const hasResumes = resumes.length > 0;

  // Afficher un skeleton pendant le chargement initial
  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <div className="h-8 w-64 bg-base-300 rounded animate-pulse mb-2"></div>
            <div className="h-4 w-48 bg-base-300 rounded animate-pulse"></div>
          </div>
          <div className="h-10 w-32 bg-base-300 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-base-300 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Tableau de bord</h1>
          <p className="text-base-content/60 mt-1">
            Gérez vos CV et suivez vos candidatures
          </p>
        </div>
        <Link href="/dashboard/resumes/new" className="btn btn-primary gap-2">
          <Plus className="w-5 h-5" />
          Nouveau CV
        </Link>
      </div>

      {/* Stats Grid */}
      {hasResumes && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="CV créés"
            value={stats?.totalResumes || 0}
            icon={FileText}
            trend={
              stats?.resumesThisMonth
                ? `+${stats.resumesThisMonth} ce mois`
                : undefined
            }
            isLoading={isLoadingStats}
          />
          <StatCard
            title="Téléchargements"
            value={stats?.downloads || 0}
            icon={Download}
            isLoading={isLoadingStats}
          />
          <StatCard
            title="Vues"
            value={stats?.views || 0}
            icon={Eye}
            isLoading={isLoadingStats}
          />
        </div>
      )}

      {/* Resumes Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-base-content">Mes CV</h2>
          {hasResumes && (
            <Link href="/dashboard/resumes" className="link link-primary text-sm">
              Voir tout
            </Link>
          )}
        </div>

        {hasResumes ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.slice(0, 5).map((resume) => (
              <ResumeCard
                key={resume.id}
                resume={resume}
                onDelete={handleDelete}
              />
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
          <EmptyState />
        )}
      </div>

      {/* Quick Actions */}
      {hasResumes && (
        <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10">
          <div className="card-body">
            <h3 className="card-title text-lg">Actions rapides</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <Link
                href="/dashboard/resumes/new"
                className="btn btn-outline gap-2 justify-start"
              >
                <Plus className="w-4 h-4" />
                Nouveau CV
              </Link>
              <button
                type="button"
                className="btn btn-outline gap-2 justify-start"
              >
                <Download className="w-4 h-4" />
                Exporter tout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;