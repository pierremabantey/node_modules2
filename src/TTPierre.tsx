import { useState, useEffect } from "react";
import type { students } from "./types/students";
import { studentsService } from "./services/studentsService";
import { StudentsMenu } from "./components/StudentsMenu";
import { Dashboard } from "./components/DashBoard";
import { StudentComponent } from "./components/Student";
import { ProjectsComponent } from "./components/Projects";
import { AssignmentsComponent } from "./components/Assignment";
import { SettingsComponent } from "./components/Settings";
import "../src/style/style.css";

// Interfaces locales pour les Projets et Affectations
interface Project {
  id: string;
  name: string;
  domain: string;
  date: string;
}
interface Assignment {
  id: string;
  studentName: string;
  projectName: string;
  role: string;
  status: string;
}

function TTPierre() {
  const [student, setStudent] = useState<students[]>([]);
  const [currentPage, setCurrentPage] = useState<string>("dashboard");
  const [loading, setLoading] = useState<boolean>(true);

  // --- NOUVEAUX STATES POUR PROJETS ET AFFECTATIONS DÉMONSTRATION SIMULÉE ---
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "prj-1",
      name: "Application E-commerce",
      domain: "Développement Web",
      date: "2026-07-10",
    },
    {
      id: "prj-2",
      name: "Système de gestion RH",
      domain: "Application Métier",
      date: "2026-07-09",
    },
    {
      id: "prj-3",
      name: "Analyse des données clients",
      domain: "Data Science",
      date: "2026-07-07",
    },
    {
      id: "prj-4",
      name: "Mobile Banking",
      domain: "Application Mobile",
      date: "2026-07-03",
    },
    {
      id: "prj-5",
      name: "Plateforme e-learning",
      domain: "Web & Mobile",
      date: "2026-07-01",
    },
  ]);

  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: "asg-1",
      studentName: "Koffi Mensah",
      projectName: "Application E-commerce",
      role: "Développeur Frontend",
      status: "En cours",
    },
    {
      id: "asg-2",
      studentName: "Adama Diallo",
      projectName: "Système de gestion RH",
      role: "Data Scientist",
      status: "En cours",
    },
  ]);

  // Chargement des étudiants
  useEffect(() => {
    const fetchlist = async () => {
      setLoading(true);
      try {
        const result = await studentsService.list();
        setStudent(result);
      } catch (error) {
        console.error("Erreur serveur", error);
      } finally {
        setLoading(false);
      }
    };
    fetchlist();
  }, []);

  // --- LOGIQUE ACTIONS ÉTUDIANTS ---
  const handleAddStudent = (newS: Omit<students, "id">) => {
    setStudent([{ ...newS, id: `std-${Date.now()}` }, ...student]);
  };
  const handleUpdateStudent = (upS: students) => {
    setStudent(student.map((s) => (s.id === upS.id ? upS : s)));
  };
  const handleDeleteStudent = (id: string) => {
    setStudent(student.filter((s) => s.id !== id));
  };

  // --- LOGIQUE ACTIONS PROJETS ---
  const handleAddProject = (newP: Omit<Project, "id">) => {
    setProjects([{ ...newP, id: `prj-${Date.now()}` }, ...projects]);
  };
  const handleUpdateProject = (upP: Project) => {
    setProjects(projects.map((p) => (p.id === upP.id ? upP : p)));
  };
  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  // --- LOGIQUE ACTIONS AFFECTATIONS ---
  const handleAddAssignment = (newA: Omit<Assignment, "id">) => {
    setAssignments([{ ...newA, id: `asg-${Date.now()}` }, ...assignments]);
  };
  const handleDeleteAssignment = (id: string) => {
    setAssignments(assignments.filter((a) => a.id !== id));
  };

  const tauxReussite = 75;

  return (
    <div className="App">
      {/* Barre latérale de navigation unifiée */}
      <StudentsMenu currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Zone d'affichage dynamique au clic */}
      <div className="content-area">
        {currentPage === "dashboard" && (
          <Dashboard
            student={student}
            loading={loading}
            tauxReussite={tauxReussite}
          />
        )}

        {currentPage === "students" && (
          <StudentComponent
            student={student}
            onAdd={handleAddStudent}
            onUpdate={handleUpdateStudent}
            onDelete={handleDeleteStudent}
          />
        )}

        {currentPage === "projects" && (
          <ProjectsComponent
            projects={projects}
            onAdd={handleAddProject}
            onUpdate={handleUpdateProject}
            onDelete={handleDeleteProject}
          />
        )}

        {currentPage === "assignments" && (
          <AssignmentsComponent
            assignments={assignments}
            students={student}
            projects={projects}
            onAdd={handleAddAssignment}
            onDelete={handleDeleteAssignment}
          />
        )}

        {currentPage === "settings" && <SettingsComponent />}
      </div>
    </div>
  );
}

export default TTPierre;
