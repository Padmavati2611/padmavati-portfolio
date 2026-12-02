import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_PORTFOLIO_DATA, PROFILE_IMAGE } from '../data/initialData';
import {
  CertificationItem,
  EducationData,
  ExperienceItem,
  PersonalInfo,
  PortfolioData,
  ProjectItem,
} from '../types';

interface PortfolioContextType {
  data: PortfolioData;
  theme: 'warm' | 'dark';
  toggleTheme: () => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  setResume: (resume: PersonalInfo['resume']) => void;
  updateEducation: (edu: Partial<EducationData>) => void;
  addProject: (project: Omit<ProjectItem, 'id'>) => void;
  editProject: (id: string, project: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  addExperience: (exp: Omit<ExperienceItem, 'id'>) => void;
  editExperience: (id: string, exp: Partial<ExperienceItem>) => void;
  deleteExperience: (id: string) => void;
  addCertification: (cert: Omit<CertificationItem, 'id'>) => void;
  editCertification: (id: string, cert: Partial<CertificationItem>) => void;
  deleteCertification: (id: string) => void;
  updateSkillCategory: (category: keyof PortfolioData['skills'], skills: string[]) => void;
  resetToDefaults: () => void;
  isEditorOpen: boolean;
  openEditor: (tab?: string) => void;
  closeEditor: () => void;
  editorActiveTab: string;
  setEditorActiveTab: (tab: string) => void;
}

const STORAGE_KEY = 'padmavati_portfolio_data_v2';
const THEME_KEY = 'padmavati_portfolio_theme_v1';

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'warm' | 'dark'>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'dark' || savedTheme === 'warm') return savedTheme;
    } catch (e) {}
    // Default to the exact warm aesthetic from abhishekbellikoppa.netlify.app
    return 'warm';
  });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'warm' ? 'dark' : 'warm';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
      return next;
    });
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioData>;

        // Guard: only accept saved skills that use the current 7-category shape.
        const savedSkills = parsed.skills as
          | Partial<PortfolioData['skills']>
          | undefined;
        const hasCurrentSkillShape =
          !!savedSkills &&
          Array.isArray(savedSkills.frontend) &&
          Array.isArray(savedSkills.backend) &&
          Array.isArray(savedSkills.fullStack);

        // Always keep the five featured projects present and correctly linked,
        // while preserving any projects the user added through the editor.
        const featuredIds = new Set(INITIAL_PORTFOLIO_DATA.projects.map((p) => p.id));
        const customProjects = (parsed.projects || []).filter(
          (p) => !featuredIds.has(p.id)
        );

        return {
          ...INITIAL_PORTFOLIO_DATA,
          ...parsed,
          personalInfo: {
            ...INITIAL_PORTFOLIO_DATA.personalInfo,
            ...(parsed.personalInfo || {}),
            // Profile photo is a fixed site asset — never overridden by stored data
            profileImage: PROFILE_IMAGE,
          },
          education: parsed.education || INITIAL_PORTFOLIO_DATA.education,
          skills: hasCurrentSkillShape
            ? { ...INITIAL_PORTFOLIO_DATA.skills, ...savedSkills }
            : INITIAL_PORTFOLIO_DATA.skills,
          projects: [...INITIAL_PORTFOLIO_DATA.projects, ...customProjects],
          experiences: parsed.experiences?.length
            ? parsed.experiences
            : INITIAL_PORTFOLIO_DATA.experiences,
          certifications:
            parsed.certifications && parsed.certifications.length > 0
              ? parsed.certifications
              : INITIAL_PORTFOLIO_DATA.certifications,
        };
      }
    } catch (e) {
      console.error('Failed to load portfolio data from storage:', e);
    }
    return INITIAL_PORTFOLIO_DATA;
  });

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editorActiveTab, setEditorActiveTab] = useState('general');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('LocalStorage save failed (possibly quota exceeded):', e);
    }
  }, [data]);

  const updatePersonalInfo = (info: Partial<PersonalInfo>) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info },
    }));
  };

  const setResume = (resume: PersonalInfo['resume']) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, resume },
    }));
  };

  const updateEducation = (edu: Partial<EducationData>) => {
    setData((prev) => ({
      ...prev,
      education: { ...prev.education, ...edu },
    }));
  };

  const addProject = (project: Omit<ProjectItem, 'id'>) => {
    const newProj: ProjectItem = {
      ...project,
      id: 'proj_' + Date.now(),
    };
    setData((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects],
    }));
  };

  const editProject = (id: string, updated: Partial<ProjectItem>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updated } : p)),
    }));
  };

  const deleteProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addExperience = (exp: Omit<ExperienceItem, 'id'>) => {
    const newExp: ExperienceItem = {
      ...exp,
      id: 'exp_' + Date.now(),
    };
    setData((prev) => ({
      ...prev,
      experiences: [newExp, ...prev.experiences],
    }));
  };

  const editExperience = (id: string, updated: Partial<ExperienceItem>) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) => (e.id === id ? { ...e, ...updated } : e)),
    }));
  };

  const deleteExperience = (id: string) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  };

  const addCertification = (cert: Omit<CertificationItem, 'id'>) => {
    const newCert: CertificationItem = {
      ...cert,
      id: 'cert_' + Date.now(),
    };
    setData((prev) => ({
      ...prev,
      certifications: [newCert, ...prev.certifications],
    }));
  };

  const editCertification = (id: string, updated: Partial<CertificationItem>) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...updated } : c)),
    }));
  };

  const deleteCertification = (id: string) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const updateSkillCategory = (category: keyof PortfolioData['skills'], skills: string[]) => {
    setData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: skills,
      },
    }));
  };

  const resetToDefaults = () => {
    setData(INITIAL_PORTFOLIO_DATA);
    localStorage.removeItem(STORAGE_KEY);
  };

  const openEditor = (tab = 'general') => {
    setEditorActiveTab(tab);
    setIsEditorOpen(true);
  };

  const closeEditor = () => {
    setIsEditorOpen(false);
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        theme,
        toggleTheme,
        updatePersonalInfo,
        setResume,
        updateEducation,
        addProject,
        editProject,
        deleteProject,
        addExperience,
        editExperience,
        deleteExperience,
        addCertification,
        editCertification,
        deleteCertification,
        updateSkillCategory,
        resetToDefaults,
        isEditorOpen,
        openEditor,
        closeEditor,
        editorActiveTab,
        setEditorActiveTab,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
