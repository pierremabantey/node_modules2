import React from "react";
import type { students } from "../types/students";

interface DashboardProps {
  student: students[];
  loading: boolean;
  tauxReussite: number;
}

export const Dashboard: React.FC<DashboardProps> = ({ student, loading, tauxReussite }) => {
  // Liste statique par défaut si ton API projets/affectations n'est pas encore alimentée
  const totalProjects = 8;
  const totalAssignments = 18;

  const recentProjects = [
    { id: 1, name: "Application E-commerce", domain: "Développement Web", date: "2026-07-10" },
    { id: 2, name: "Système de gestion RH", domain: "Application Métier", date: "2026-07-09" },
    { id: 3, name: "Analyse des données clients", domain: "Data Science", date: "2026-07-07" },
    { id: 4, name: "Mobile Banking", domain: "Application Mobile", date: "2026-07-03" },
    { id: 5, name: "Plateforme e-learning", domain: "Web & Mobile", date: "2026-07-01" },
  ];

  const recentAssignments = [
    { id: 1, name: "Koffi Mensah", project: "Application E-commerce", role: "Développeur Frontend", status: "En cours" },
    { id: 2, name: "Adama Diallo", project: "IA pour la productivité", role: "Data Scientist", status: "En cours" },
    { id: 3, name: "Fatou Sylla", project: "Analyse des données clients", role: "Analyste de données", status: "En cours" },
    { id: 4, name: "Mohamed Traoré", project: "Mobile Banking", role: "Développeur Mobile", status: "En cours" },
    { id: 5, name: "Aminata Ballo", project: "Plateforme e-learning", role: "UI/UX Designer", status: "En cours" },
  ];

  // Tri automatique temporel décroissant basé sur le champ date de ton interface
  const top5Students = [...student]
    .sort((a, b) => new Date(b.date || "").getTime() - new Date(a.date || "").getTime())
    .slice(0, 5);

  return (
    <div className="view-container">
      <div className="header-zone">
        <h2>Tableau de bord</h2>
        <p>Vue d'ensemble de votre système de gestion des affectations</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card card-blue">
          <strong>{student.length}</strong>
          <span>Total Étudiants</span>
        </div>
        <div className="stat-card card-green">
          <strong>{totalProjects}</strong>
          <span>Projets</span>
        </div>
        <div className="stat-card card-purple">
          <strong>{totalAssignments}</strong>
          <span>Affectations</span>
        </div>
        <div className="stat-card card-amber">
          <strong>{tauxReussite}%</strong>
          <span>Taux de réussite</span>
        </div>
      </div>

      <div className="dashboard-panels-grid">
        {/* Colonne 1 : Les Étudiants */}
        <div className="panel-card">
          <h3>Top 5 derniers étudiants</h3>
          {loading ? (
            <p className="loading-text">Chargement en cours...</p>
          ) : top5Students.length === 0 ? (
            <p className="loading-text" style={{ fontStyle: "italic" }}>Aucun étudiant en base.</p>
          ) : (
            <div className="recent-list font-vertical-list">
              {top5Students.map((s, index) => (
                <div className="recent-item item-vertical" key={s.id}>
                  <div className="avatar-section block-centered">
                    <span className="avatar-badge">{index + 1}</span>
                    <div className="avatar-frame large-frame">
                      <img 
                        src={`/photos/${s.id}.jpg`} 
                        alt={s.name} 
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          const fallback = (e.target as HTMLImageElement).nextElementSibling;
                          if (fallback) (fallback as HTMLElement).style.display = 'flex';
                        }}
                      />
                      <div className="avatar-placeholder">{s.name ? s.name.charAt(0) : "?"}</div>
                    </div>
                  </div>
                  <div className="item-details details-vertical text-centered">
                    <strong className="item-name">{s.name}</strong>
                    <span className="item-sub">{s.filiere || "Informatique"}</span>
                  </div>
                  <div className="item-date date-bottom">{s.date || "2026-07-10"}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Colonne 2 : Les Projets */}
        <div className="panel-card">
          <h3>Top 5 derniers projets</h3>
          <div className="recent-list">
            {recentProjects.map((p, index) => (
              <div className="recent-item" key={p.id}>
                <div className="avatar-section">
                  <span className="avatar-badge rank-project">{index + 1}</span>
                </div>
                <div className="item-details no-avatar">
                  <strong className="item-name">{p.name}</strong>
                  <span className="item-sub">{p.domain}</span>
                </div>
                <div className="item-date">{p.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne 3 : Les Affectations */}
        <div className="panel-card">
          <h3>Top 5 dernières affectations</h3>
          <div className="recent-list">
            {recentAssignments.map((a, index) => (
              <div className="recent-item" key={a.id}>
                <div className="avatar-section">
                  <span className="avatar-badge rank-assignment">{index + 1}</span>
                </div>
                <div className="item-details no-avatar">
                  <strong className="item-name">{a.name}</strong>
                  <span className="item-sub">{a.project} — <span className="role-highlight">{a.role}</span></span>
                </div>
                <div className="item-status status-active">{a.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
