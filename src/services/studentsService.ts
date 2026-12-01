import axios from "axios";
import type { students } from "./../types/students";

// --- 1. DÉFINITION DES INTERFACES LOGIQUES ---
export interface Project {
  id: string;
  name: string;
  domain: string;
  date: string;
  manager?: string;
  status?: string;
}

export interface Assignment {
  id: string;
  studentName: string;
  projectName: string;
  role: string;
  status: string;
}

// --- 2. CONTRATS INTERFACES POUR TYPE SCRIPT ---
interface CrudStudents {
  list: () => Promise<students[]>;
  create: (newStudent: Omit<students, 'id'>) => Promise<students>;
  update: (updatedStudent: students) => Promise<students>;
  delete: (id: string) => Promise<void>;
}

interface CrudProjects {
  list: () => Promise<Project[]>;
  create: (newProject: Omit<Project, 'id'>) => Promise<Project>;
  delete: (id: string) => Promise<void>;
}

interface CrudAssignments {
  list: () => Promise<Assignment[]>;
  create: (newAsg: Omit<Assignment, 'id'>) => Promise<Assignment>;
  delete: (id: string) => Promise<void>;
}

// URL de ton serveur json-server / backend (Port 3002)
const API_URL = "http://localhost:3002";

// --- 3. TOUS LES APPELS : MODULE ÉTUDIANTS ---
export const studentsService: CrudStudents = {
  list: async () => {
    const response = await axios.get<students[]>(`${API_URL}/students`);
    return response.data;
  },  
  create: async (newStudent) => {
    const response = await axios.post<students>(`${API_URL}/students`, newStudent);
    return response.data;
  },
  update: async (updatedStudent) => {
    const response = await axios.put<students>(`${API_URL}/students/${updatedStudent.id}`, updatedStudent);
    return response.data;
  },
  delete: async (id) => {
    await axios.delete(`${API_URL}/students/${id}`);
  }
};

// --- 4. TOUS LES APPELS : MODULE PROJETS ---
export const projectsService: CrudProjects = {
  list: async () => {
    const response = await axios.get<Project[]>(`${API_URL}/projects`);
    return response.data;
  },
  create: async (newProject) => {
    const response = await axios.post<Project>(`${API_URL}/projects`, newProject);
    return response.data;
  },
  delete: async (id) => {
    await axios.delete(`${API_URL}/projects/${id}`);
  }
};

// --- 5. TOUS LES APPELS : MODULE AFFECTATIONS ---
export const assignmentsService: CrudAssignments = {
  list: async () => {
    const response = await axios.get<Assignment[]>(`${API_URL}/assignments`);
    return response.data;
  },
  create: async (newAsg) => {
    const response = await axios.post<Assignment>(`${API_URL}/assignments`, newAsg);
    return response.data;
  },
  delete: async (id) => {
    await axios.delete(`${API_URL}/assignments/${id}`);
  }
};
