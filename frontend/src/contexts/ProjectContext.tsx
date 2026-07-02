import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project } from '@/types/project';
import { mockProjects } from '@/data/mockData';

interface ProjectContextType {
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'projectNumber' | 'createdAt' | 'updatedAt' | 'versions'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);
const PROJECTS_SEED_VERSION = '2026-05-aussel-projects-v2';

// Função para gerar número do projeto
const generateProjectNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `PRJ-${year}-${random}`;
};

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);

  // Carregar projetos do localStorage ou usar mockProjects
  useEffect(() => {
    const seedVersion = localStorage.getItem('projectsSeedVersion');
    const stored = localStorage.getItem('projects');
    if (stored && seedVersion === PROJECTS_SEED_VERSION) {
      setProjects(JSON.parse(stored));
    } else {
      setProjects(mockProjects);
      localStorage.setItem('projects', JSON.stringify(mockProjects));
      localStorage.setItem('projectsSeedVersion', PROJECTS_SEED_VERSION);
    }
  }, []);

  const addProject = (projectData: Omit<Project, 'id' | 'projectNumber' | 'createdAt' | 'updatedAt' | 'versions'>) => {
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString(),
      projectNumber: generateProjectNumber(),
      currentVersion: '1.0.0',
      versions: [{
        id: Date.now().toString(),
        version: '1.0.0',
        createdAt: new Date(),
        notes: 'Versão inicial do projeto',
        changes: ['Projeto criado'],
      }],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    localStorage.setItem('projects', JSON.stringify(updatedProjects));
  };

  const updateProject = (id: string, updatedData: Partial<Project>) => {
    const updatedProjects = projects.map(p => 
      p.id === id ? { ...p, ...updatedData, updatedAt: new Date() } : p
    );
    setProjects(updatedProjects);
    localStorage.setItem('projects', JSON.stringify(updatedProjects));
  };

  const deleteProject = (id: string) => {
    const updatedProjects = projects.filter(p => p.id !== id);
    setProjects(updatedProjects);
    localStorage.setItem('projects', JSON.stringify(updatedProjects));
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject, deleteProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};
