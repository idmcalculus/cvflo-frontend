import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { CV, WorkExperience, Education, Skill, Project, Language, Reference, CustomSection } from '../types';
import { generateId } from '../lib/utils';

interface CVState {
  currentCV: CV | null;
  isEditing: boolean;
  isDirty: boolean;
  lastSaved: Date | null;

  // CV Management
  setCurrentCV: (cv: CV | null) => void;
  createNewCV: (title: string, template: string) => CV;
  updateCV: (updates: Partial<CV>) => void;
  markClean: () => void;

  // Personal Info
  updatePersonalInfo: (info: CV['personal_info']) => void;

  // Work Experience
  addWorkExperience: () => string;
  updateWorkExperience: (id: string, data: Partial<WorkExperience>) => void;
  removeWorkExperience: (id: string) => void;
  reorderWorkExperience: (fromIndex: number, toIndex: number) => void;

  // Education
  addEducation: () => string;
  updateEducation: (id: string, data: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  reorderEducation: (fromIndex: number, toIndex: number) => void;

  // Skills
  addSkill: () => string;
  updateSkill: (id: string, data: Partial<Skill>) => void;
  removeSkill: (id: string) => void;

  // Projects
  addProject: () => string;
  updateProject: (id: string, data: Partial<Project>) => void;
  removeProject: (id: string) => void;

  // Languages
  addLanguage: () => string;
  updateLanguage: (id: string, data: Partial<Language>) => void;
  removeLanguage: (id: string) => void;

  // References
  addReference: () => string;
  updateReference: (id: string, data: Partial<Reference>) => void;
  removeReference: (id: string) => void;

  // Custom Sections
  addCustomSection: (title: string) => string;
  updateCustomSection: (id: string, data: Partial<CustomSection>) => void;
  removeCustomSection: (id: string) => void;
}

export const useCVStore = create<CVState>()(
  immer((set, get) => ({
    currentCV: null,
    isEditing: false,
    isDirty: false,
    lastSaved: null,

    setCurrentCV: (cv) => {
      set((state) => {
        state.currentCV = cv;
        state.isEditing = !!cv;
        state.isDirty = false;
      });
    },

    createNewCV: (title, template) => {
      const newCV: CV = {
        id: generateId(),
        title,
        template,
        personal_info: {
          full_name: '',
          email: '',
        },
        work_experience: [],
        education: [],
        skills: [],
        projects: [],
        languages: [],
        references: [],
        custom_sections: [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      set((state) => {
        state.currentCV = newCV;
        state.isEditing = true;
        state.isDirty = true;
      });

      return newCV;
    },

    updateCV: (updates) => {
      set((state) => {
        if (state.currentCV) {
          Object.assign(state.currentCV, updates);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    markClean: () => {
      set((state) => {
        state.isDirty = false;
        state.lastSaved = new Date();
      });
    },

    updatePersonalInfo: (info) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.personal_info = info;
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    addWorkExperience: () => {
      const id = generateId();
      set((state) => {
        if (state.currentCV) {
          state.currentCV.work_experience.push({
            id,
            position: '',
            company: '',
            start_date: '',
            current: false,
            description: '',
          });
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
      return id;
    },

    updateWorkExperience: (id, data) => {
      set((state) => {
        if (state.currentCV) {
          const index = state.currentCV.work_experience.findIndex(exp => exp.id === id);
          if (index !== -1) {
            Object.assign(state.currentCV.work_experience[index], data);
            state.currentCV.updated_at = new Date().toISOString();
            state.isDirty = true;
          }
        }
      });
    },

    removeWorkExperience: (id) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.work_experience = state.currentCV.work_experience.filter(exp => exp.id !== id);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    reorderWorkExperience: (fromIndex, toIndex) => {
      set((state) => {
        if (state.currentCV && fromIndex !== toIndex) {
          const items = state.currentCV.work_experience;
          const [removed] = items.splice(fromIndex, 1);
          items.splice(toIndex, 0, removed);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    addEducation: () => {
      const id = generateId();
      set((state) => {
        if (state.currentCV) {
          state.currentCV.education.push({
            id,
            degree: '',
            institution: '',
            start_date: '',
            current: false,
          });
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
      return id;
    },

    updateEducation: (id, data) => {
      set((state) => {
        if (state.currentCV) {
          const index = state.currentCV.education.findIndex(edu => edu.id === id);
          if (index !== -1) {
            Object.assign(state.currentCV.education[index], data);
            state.currentCV.updated_at = new Date().toISOString();
            state.isDirty = true;
          }
        }
      });
    },

    removeEducation: (id) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.education = state.currentCV.education.filter(edu => edu.id !== id);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    reorderEducation: (fromIndex, toIndex) => {
      set((state) => {
        if (state.currentCV && fromIndex !== toIndex) {
          const items = state.currentCV.education;
          const [removed] = items.splice(fromIndex, 1);
          items.splice(toIndex, 0, removed);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    addSkill: () => {
      const id = generateId();
      set((state) => {
        if (state.currentCV) {
          state.currentCV.skills.push({
            id,
            name: '',
            level: 'intermediate',
          });
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
      return id;
    },

    updateSkill: (id, data) => {
      set((state) => {
        if (state.currentCV) {
          const index = state.currentCV.skills.findIndex(skill => skill.id === id);
          if (index !== -1) {
            Object.assign(state.currentCV.skills[index], data);
            state.currentCV.updated_at = new Date().toISOString();
            state.isDirty = true;
          }
        }
      });
    },

    removeSkill: (id) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.skills = state.currentCV.skills.filter(skill => skill.id !== id);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    addProject: () => {
      const id = generateId();
      set((state) => {
        if (state.currentCV) {
          state.currentCV.projects.push({
            id,
            name: '',
            description: '',
            technologies: [],
          });
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
      return id;
    },

    updateProject: (id, data) => {
      set((state) => {
        if (state.currentCV) {
          const index = state.currentCV.projects.findIndex(project => project.id === id);
          if (index !== -1) {
            Object.assign(state.currentCV.projects[index], data);
            state.currentCV.updated_at = new Date().toISOString();
            state.isDirty = true;
          }
        }
      });
    },

    removeProject: (id) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.projects = state.currentCV.projects.filter(project => project.id !== id);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    addLanguage: () => {
      const id = generateId();
      set((state) => {
        if (state.currentCV) {
          state.currentCV.languages.push({
            id,
            name: '',
            proficiency: 'conversational',
          });
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
      return id;
    },

    updateLanguage: (id, data) => {
      set((state) => {
        if (state.currentCV) {
          const index = state.currentCV.languages.findIndex(lang => lang.id === id);
          if (index !== -1) {
            Object.assign(state.currentCV.languages[index], data);
            state.currentCV.updated_at = new Date().toISOString();
            state.isDirty = true;
          }
        }
      });
    },

    removeLanguage: (id) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.languages = state.currentCV.languages.filter(lang => lang.id !== id);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    addReference: () => {
      const id = generateId();
      set((state) => {
        if (state.currentCV) {
          state.currentCV.references.push({
            id,
            name: '',
            position: '',
            company: '',
            relationship: '',
          });
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
      return id;
    },

    updateReference: (id, data) => {
      set((state) => {
        if (state.currentCV) {
          const index = state.currentCV.references.findIndex(ref => ref.id === id);
          if (index !== -1) {
            Object.assign(state.currentCV.references[index], data);
            state.currentCV.updated_at = new Date().toISOString();
            state.isDirty = true;
          }
        }
      });
    },

    removeReference: (id) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.references = state.currentCV.references.filter(ref => ref.id !== id);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },

    addCustomSection: (title) => {
      const id = generateId();
      set((state) => {
        if (state.currentCV) {
          state.currentCV.custom_sections.push({
            id,
            title,
            content: '',
            items: [],
          });
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
      return id;
    },

    updateCustomSection: (id, data) => {
      set((state) => {
        if (state.currentCV) {
          const index = state.currentCV.custom_sections.findIndex(section => section.id === id);
          if (index !== -1) {
            Object.assign(state.currentCV.custom_sections[index], data);
            state.currentCV.updated_at = new Date().toISOString();
            state.isDirty = true;
          }
        }
      });
    },

    removeCustomSection: (id) => {
      set((state) => {
        if (state.currentCV) {
          state.currentCV.custom_sections = state.currentCV.custom_sections.filter(section => section.id !== id);
          state.currentCV.updated_at = new Date().toISOString();
          state.isDirty = true;
        }
      });
    },
  }))
);