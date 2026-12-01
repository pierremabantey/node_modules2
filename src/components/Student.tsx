import React, { useState } from 'react';
import type { students } from '../types/students';

interface StudentProps {
  student: students[];
  onAdd: (newStudent: Omit<students, 'id'>) => void;
  onUpdate: (updatedStudent: students) => void;
  onDelete: (id: string) => void;
}

export const StudentComponent: React.FC<StudentProps> = ({ student, onAdd, onUpdate, onDelete }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tous');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<students | null>(null);

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMatricule, setFormMatricule] = useState('');
  const [formFiliere, setFormFiliere] = useState('');
  const [formStatut, setFormStatut] = useState('Actif');

  const openAddModal = () => {
    setEditingStudent(null);
    setFormName(''); setFormEmail(''); setFormFiliere(''); setFormStatut('Actif');
    setFormMatricule(`MAT-${Date.now().toString().slice(-6)}`);
    setIsModalOpen(true);
  };

  const openEditModal = (s: students) => {
    setEditingStudent(s);
    setFormName(s.name || ''); setFormEmail(s.email || '');
    setFormMatricule(s.matricule || ''); setFormFiliere(s.filiere || '');
    setFormStatut(s.statut || 'Actif');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formFiliere.trim() || !formEmail.trim()) return;

    if (editingStudent) {
      onUpdate({
        ...editingStudent,
        name: formName,
        email: formEmail,
        matricule: formMatricule,
        filiere: formFiliere,
        statut: formStatut,
      });
    } else {
      const dateAujourdHui = new Date().toISOString().split('T')[0];
      onAdd({
        name: formName,
        email: formEmail,
        matricule: formMatricule,
        filiere: formFiliere,
        statut: formStatut,
        date: dateAujourdHui,
      });
    }
    setIsModalOpen(false);
  };

  const filteredStudents = student.filter(s => {
    const sName = s.name ? s.name.toLowerCase() : '';
    const sFiliere = s.filiere ? s.filiere.toLowerCase() : '';
    const query = searchQuery.toLowerCase();
    
    const matchesSearch = sName.includes(query) || sFiliere.includes(query);
    const matchesStatus = statusFilter === 'Tous' || s.statut === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="view-container">
      <div className="header-zone">
        <h2>Gestion des étudiants</h2>
        <p>Pilotez, recherchez et gérez les profils des étudiants d'INNOVERTEC.</p>
      </div>

      <div className="control-bar">
        <div className="search-box-wrapper">
          <input 
            type="text" 
            placeholder="🔍 Rechercher un étudiant par son nom ou sa filière..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="filter-select">
            <option value="Tous">Tous les statuts</option>
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
          </select>
        </div>
        <button onClick={openAddModal} className="add-primary-btn">+ Ajouter un étudiant</button>
      </div>

      <div className="panel-card table-responsive">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th style={{ width: '80px' }}>Rang</th>
              <th>Matricule</th>
              <th>Nom & Prénom</th>
              <th>Email</th>
              <th>Filière</th>
              <th>Statut</th>
              <th>Date</th>
              <th className="td-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s, index) => (
              <tr key={s.id}>
                <td><strong>#{index + 1}</strong></td>
                <td><strong className="table-important-text">{s.matricule}</strong></td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td className="txt-desc">{s.filiere}</td>
                <td><span className={`item-status ${s.statut === 'Actif' ? 'status-active' : 'status-inactive'}`}>{s.statut}</span></td>
                <td>{s.date}</td>
                <td className="td-actions">
                  <button onClick={() => openEditModal(s)} className="action-btn modifier-btn">Modifier</button>
                  <button onClick={() => window.confirm('Supprimer ?') && onDelete(s.id)} className="action-btn delete">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h3>{editingStudent ? 'Modifier la fiche' : 'Enregistrer un étudiant'}</h3>
            <form onSubmit={handleSubmit} className="form-body">
              <label>Nom et Prénom *</label>
              <input type="text" value={formName} onChange={e => setFormName(e.target.value)} required />
              <label>Email *</label>
              <input type="email" value={formEmail} onChange={e => setFormEmail(e.target.value)} required />
              <label>Filière *</label>
              <input type="text" value={formFiliere} onChange={e => setFormFiliere(e.target.value)} required />
              <label>Statut *</label>
              <select value={formStatut} onChange={e => setFormStatut(e.target.value)} className="filter-select select-full-width">
                <option value="Actif">Actif</option>
                <option value="Inactif">Inactif</option>
              </select>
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
