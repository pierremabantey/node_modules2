

interface StudentsMenuProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export function StudentsMenu({ currentPage, setCurrentPage }: StudentsMenuProps) {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-brand">
          <h1>  ProjetcFLOW</h1>
          <p>Students-Project-Success</p>
        </div>

      
        <nav className="sidebar-links">
          <button
            onClick={() => setCurrentPage("dashboard")}
            className={`menu-btn ${currentPage === "dashboard" ? "active" : ""}`}
          >
            Tableau de bord
          </button>
          
          <button
            onClick={() => setCurrentPage("products")}
            className={`menu-btn ${currentPage === "students" ? "active" : ""}`}
          >
            Etudiants
          </button>

          <button
            onClick={() => setCurrentPage("new")}
            className={`menu-btn ${currentPage === "" ? "active" : ""}`}
          >
            projets
        
          </button>

 <button
            onClick={() => setCurrentPage("new")}
            className={`menu-btn ${currentPage === "" ? "active" : ""}`}
          >
            
            Affectations
          </button>

        </nav>
      </div>

      <div className="sidebar-footer">
       Parametre
      </div>
      <div className="sidebar-footer">
       Deconnexion
      </div>
      
    </aside>
    
  );
  
}
