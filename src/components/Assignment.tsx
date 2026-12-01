import React, { useState } from 'react';
import type { students } from '../types/students';
import type { Project, Assignment } from '../services/studentsService';

interface AssignmentsProps {
  assignments: Assignment[];
  students: students[];
  projects: Project[];
  onAdd: (newAsg: Omit<Assignment, 'id'>) => void;
  onDelete: (id: string) => void;
}

export const AssignmentsComponent: React.FC<AssignmentsProps> = ({ assignments, students, projects, onAdd, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [formRole, setFormRole] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !selectedProject || !formRole.trim()) return;

    onAdd({
      studentName: selectedStudent,
      projectName: selectedProject,
      role: formRole,
      status: 'En cours'
    });
    setIsModalOpen(false);
    setSelectedStudent(''); setSelectedProject(''); setFormRole('');
  };

  return (
    <div className="view-container">
      <div className="header-zone">
        <h2>Gestion des affectations</h2>
        <p>Associez vos étudiants aux différents projets actifs au sein d'INNOVERTEC.</p>
      </div>

      <div className="control-bar" style={{ justifyContent: 'flex-end' }}>
        <button onClick={() => setIsModalOpen(true)} className="add-primary-btn">+ Nouvelle Affectation</button>
      </div>

      <div className="panel-card table-responsive">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Étudiant</th>
              <th>Projet Assigné</th>
              <th>Rôle</th>
              <th>Statut de mission</th>
              <th className="td-actions">Action</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.id}>
                <td><strong className="table-important-text">{a.studentName}</strong></td>
                <td className="txt-desc">{a.projectName}</td>
                <td className="role-highlight">{a.role}</td>
                <td><span className="item-status status-active">{a.status}</span></td>
                <td className="td-actions">
                  <button onClick={() => window.confirm('Retirer ?') && onDelete(a.id)} className="action-btn delete">Retirer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h3>Créer une affectation d'équipe</h3>
            <form onSubmit={handleSubmit} className="form-body">
              <label>Choisir un étudiant *</label>
              <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} required className="filter-select select-full-width">
                <option value="">-- Sélectionner --</option>
                {students.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>

              <label>Choisir un projet *</label>
              <select value={selectedProject} onChange={e => setSelectedProject(e.target.value)} required className="filter-select select-full-width">
                <option value="">-- Sélectionner --</option>
                {projects.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>

              <label>Rôle attribué *</label>
              <input type="text" placeholder="Ex: Développeur Backend" value={formRole} onChange={e => setFormRole(e.target.value)} required />

              <div className="modal-actions-wrapper">
                <button type="button" onClick={() => setIsModalOpen(false)} className="action-btn btn-amber-action">Annuler</button>
                <button type="submit" className="action-btn btn-blue-action">Affecter</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
