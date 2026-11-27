import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProjectItem } from '../types/portfolio';
import { projectsData as defaultProjects } from '../data/projects';

const STORAGE_KEY_AUTH = 'nu_portfolio_owner_session';
const STORAGE_KEY_PROJECTS = 'nu_portfolio_custom_projects';
const OWNER_PIN = 'nethmi2026';

interface OwnerContextType {
  isOwner: boolean;
  isAuthModalOpen: boolean;
  isEditorModalOpen: boolean;
  editingProject: ProjectItem | null;
  projects: ProjectItem[];
  unlock: (pin: string) => boolean;
  lock: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openNewProjectModal: () => void;
  openEditProjectModal: (project: ProjectItem) => void;
  closeEditorModal: () => void;
  saveProject: (project: ProjectItem) => void;
  deleteProject: (id: string) => void;
  resetProjects: () => void;
  downloadProjectsFile: () => void;
}

const OwnerContext = createContext<OwnerContextType | undefined>(undefined);

export const OwnerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOwner, setIsOwner] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isEditorModalOpen, setIsEditorModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>(defaultProjects);

  // Load persistence from localStorage on startup
  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem(STORAGE_KEY_AUTH);
      if (savedAuth === 'true') {
        setIsOwner(true);
      }

      const savedProjects = localStorage.getItem(STORAGE_KEY_PROJECTS);
      if (savedProjects) {
        setProjects(JSON.parse(savedProjects));
      }
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    }
  }, []);

  // Save projects to localStorage whenever updated by owner
  const persistProjects = (updatedProjects: ProjectItem[]) => {
    setProjects(updatedProjects);
    try {
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(updatedProjects));
    } catch (e) {
      console.warn('Could not write projects to localStorage', e);
    }
  };

  const unlock = (pin: string): boolean => {
    if (pin.trim() === OWNER_PIN) {
      setIsOwner(true);
      try {
        localStorage.setItem(STORAGE_KEY_AUTH, 'true');
      } catch (e) {
        console.warn('Could not write auth to localStorage', e);
      }
      setIsAuthModalOpen(false);
      return true;
    }
    return false;
  };

  const lock = () => {
    setIsOwner(false);
    try {
      localStorage.removeItem(STORAGE_KEY_AUTH);
    } catch (e) {
      console.warn('Could not clear auth from localStorage', e);
    }
  };

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const openNewProjectModal = () => {
    setEditingProject(null);
    setIsEditorModalOpen(true);
  };

  const openEditProjectModal = (project: ProjectItem) => {
    setEditingProject(project);
    setIsEditorModalOpen(true);
  };

  const closeEditorModal = () => {
    setEditingProject(null);
    setIsEditorModalOpen(false);
  };

  const saveProject = (project: ProjectItem) => {
    const exists = projects.some((p) => p.id === project.id);
    let updated: ProjectItem[];
    if (exists) {
      updated = projects.map((p) => (p.id === project.id ? project : p));
    } else {
      updated = [project, ...projects];
    }
    persistProjects(updated);
    closeEditorModal();
  };

  const deleteProject = (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    persistProjects(updated);
  };

  const resetProjects = () => {
    try {
      localStorage.removeItem(STORAGE_KEY_PROJECTS);
    } catch (e) {
      console.warn('Could not clear projects from localStorage', e);
    }
    setProjects(defaultProjects);
  };

  const downloadProjectsFile = () => {
    const content = `import { ProjectItem } from '../types/portfolio';\n\nexport const projectsData: ProjectItem[] = ${JSON.stringify(
      projects,
      null,
      2
    )};\n`;

    const blob = new Blob([content], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'projects.ts';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <OwnerContext.Provider
      value={{
        isOwner,
        isAuthModalOpen,
        isEditorModalOpen,
        editingProject,
        projects,
        unlock,
        lock,
        openAuthModal,
        closeAuthModal,
        openNewProjectModal,
        openEditProjectModal,
        closeEditorModal,
        saveProject,
        deleteProject,
        resetProjects,
        downloadProjectsFile,
      }}
    >
      {children}
    </OwnerContext.Provider>
  );
};

export const useOwner = (): OwnerContextType => {
  const context = useContext(OwnerContext);
  if (!context) {
    throw new Error('useOwner must be used within an OwnerProvider');
  }
  return context;
};
