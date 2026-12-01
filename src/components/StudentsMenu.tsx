interface StudentsMenuProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function StudentsMenu({ currentPage, setCurrentPage }: StudentsMenuProps) {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-brand">
          <h1>ProjectFlow</h1>
          <p>Students-Project-Success</p>
        </div>

        <nav className="sidebar-links">
          {/* 1. Onglet Tableau de bord */}
          <button
            onClick={() => setCurrentPage("dashboard")}
            className={`menu-btn ${currentPage === "dashboard" ? "active" : ""}`}
          >
            📊 Tableau de bord
          </button>
          
          {/* 2. Onglet Étudiants (Envoie et vérifie "students") */}
          <button
            onClick={() => setCurrentPage("students")}
            className={`menu-btn ${currentPage === "students" ? "active" : ""}`}
          >
            👥 Étudiants
          </button>

          {/* 3. Onglet Projets (Envoie et vérifie "projects") */}
          <button
            onClick={() => setCurrentPage("projects")}
            className={`menu-btn ${currentPage === "projects" ? "active" : ""}`}
          >
            📁 Projets
          </button>

          {/* 4. Onglet Affectations (Envoie et vérifie "assignments") */}
          <button
            onClick={() => setCurrentPage("assignments")}
            className={`menu-btn ${currentPage === "assignments" ? "active" : ""}`}
          >
            🔗 Affectations
          </button>
        </nav>
      </div>

      {/* Pied de la Sidebar converti en boutons interactifs pour les styles */}
      <div className="sidebar-footer-container" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button 
          onClick={() => setCurrentPage("settings")}
          className={`menu-btn ${currentPage === "settings" ? "active" : ""}`}
          style={{ paddingLeft: currentPage === "settings" ? "2rem" : "1rem" }}
        >
          ⚙️ Paramètres
        </button>
        <button 
          onClick={() => alert("Déconnexion de ProjectFlow")}
          className="menu-btn"
          style={{ color: '#ef4444' }}
        >
          🚪 Déconnexion
        </button>
      </div>
    </aside>
  );
}
