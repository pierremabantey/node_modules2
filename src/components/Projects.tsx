import React, { useState } from 'react';
import type { Project } from '../services/studentsService';

interface ProjectsProps {
  projects: Project[];
  onAdd: (newProject: Omit<Project, 'id'>) => void;
  onUpdate: (updatedProject: Project) => void;
  onDelete: (id: string) => void;
}

export const ProjectsComponent: React.FC<ProjectsProps> = ({ projects, onAdd, onUpdate, onDelete }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [formName, setFormName] = useState('');
  const [formDomain, setFormDomain] = useState('');

  const openAddModal = () => {
    setEditingProject(null);
    setFormName(''); setFormDomain('');
    setIsModalOpen(true);
  };

  const openEditModal = (p: Project) => {
    setEditingProject(p);
    setFormName(p.name); setFormDomain(p.domain);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDomain.trim()) return;

    if (editingProject) {
      onUpdate({ ...editingProject, name: formName, domain: formDomain });
    } else {
      const dateAujourdHui = new Date().toISOString().split('T')[0];
      onAdd({ name: formName, domain: formDomain, date: dateAujourdHui, status: 'En cours' });
    }
    setIsModalOpen(false);
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="header-zone">
        <h2>Gestion des projets</h2>
        <p>Consultez, ajoutez ou modifiez la liste des projets actifs d'INNOVERTEC.</p>
      </div>

      <div className="control-bar">
        <input 
          type="text" 
          placeholder="🔍 Rechercher un projet par nom ou domaine..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button onClick={openAddModal} className="add-primary-btn">+ Ajouter un projet</button>
      </div>

      <div className="panel-card table-responsive">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Rang</th>
              <th>Nom du Projet</th>
              <th>Domaine</th>
              <th>Date de création</th>
              <th className="td-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((p, index) => (
              <tr key={p.id}>
                <td><strong>#{index + 1}</strong></td>
                <td><strong className="table-important-text">{p.name}</strong></td>
                <td className="txt-desc">{p.domain}</td>
                <td>{p.date}</td>
                <td className="td-actions">
                  <button onClick={() => openEditModal(p)} className="action-btn modifier-btn">Modifier</button>
                  <button onClick={() => window.confirm('Supprimer ce projet ?') && onDelete(p.id)} className="action-btn delete">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h3>{editingProject ? 'Modifier le projet' : 'Créer un nouveau projet'}</h3>
            <form onSubmit={handleSubmit} className="form-body">
              <label>Nom du projet *</label>
              <input type="text" value={formName} onChange={e => setFormName(e.target.value)} required />
              <label>Domaine technique *</label>
              <input type="text" value={formDomain} onChange={e => setFormDomain(e.target.value)} required />
              <div className="modal-actions-wrapper">
                <button type="button" onClick={() => setIsModalOpen(false)} className="action-btn btn-amber-action">Annuler</button>
                <button type="submit" className="action-btn btn-blue-action">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
