import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Save,
  Eye,
  Download,
  Settings,
  Plus,
  ChevronLeft,
  ChevronRight,
  FileText,
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderOpen,
  Globe,
  Users,
  Layers,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

import { useCVStore } from '../../stores/cvStore';
import { useCV } from '../../hooks/useCV';
import { usePDF } from '../../hooks/usePDF';
import Button from '../ui/Button';
import Card from '../ui/Card';
import PersonalInfoSection from './sections/PersonalInfoSection';
import WorkExperienceSection from './sections/WorkExperienceSection';
// import EducationSection from './sections/EducationSection';
// import SkillsSection from './sections/SkillsSection';
// import ProjectsSection from './sections/ProjectsSection';
// import LanguagesSection from './sections/LanguagesSection';
// import ReferencesSection from './sections/ReferencesSection';
// import CustomSectionsSection from './sections/CustomSectionsSection';
import CVPreview from './CVPreview';
import TemplateSelector from './TemplateSelector';

const CVBuilder = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('personalInfo');
  const [showPreview, setShowPreview] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { currentCV, isDirty, markClean } = useCVStore();
  const { cv, isLoading, updateCV, createCV } = useCV(id);
  const { generatePDF, generatePreview, isGenerating, isGeneratingPreview } =
    usePDF();

  const sections = [
    {
      id: 'personalInfo',
      label: t('cv.sections.personalInfo'),
      icon: User,
      component: PersonalInfoSection,
    },
    {
      id: 'workExperience',
      label: t('cv.sections.workExperience'),
      icon: Briefcase,
      component: WorkExperienceSection,
    },
    // { id: 'education', label: t('cv.sections.education'), icon: GraduationCap, component: EducationSection },
    // { id: 'skills', label: t('cv.sections.skills'), icon: Code, component: SkillsSection },
    // { id: 'projects', label: t('cv.sections.projects'), icon: FolderOpen, component: ProjectsSection },
    // { id: 'languages', label: t('cv.sections.languages'), icon: Globe, component: LanguagesSection },
    // { id: 'references', label: t('cv.sections.references'), icon: Users, component: ReferencesSection },
    // { id: 'customSections', label: t('cv.sections.customSections'), icon: Layers, component: CustomSectionsSection },
  ];

  const currentSectionIndex = sections.findIndex((s) => s.id === activeSection);
  const CurrentSectionComponent = sections[currentSectionIndex]?.component;

  // Auto-save functionality
  useEffect(() => {
    if (!isDirty || !currentCV) return;

    const saveTimer = setTimeout(async () => {
      try {
        setIsSaving(true);
        if (id && id !== 'new') {
          await updateCV({ id, data: currentCV });
        } else {
          const newCV = await createCV(currentCV);
          navigate(`/cv/${newCV.id}`, { replace: true });
        }
        markClean();
      } catch (error) {
        console.error('Auto-save failed:', error);
      } finally {
        setIsSaving(false);
      }
    }, 2000);

    return () => clearTimeout(saveTimer);
  }, [currentCV, isDirty, id, updateCV, createCV, markClean, navigate]);

  const handleSave = async () => {
    if (!currentCV) return;

    try {
      setIsSaving(true);
      if (id && id !== 'new') {
        await updateCV({ id, data: currentCV });
      } else {
        const newCV = await createCV(currentCV);
        navigate(`/cv/${newCV.id}`, { replace: true });
      }
      markClean();
      toast.success(t('common.save') + ' ' + t('common.success'));
    } catch (error) {
      toast.error('Failed to save CV');
    } finally {
      setIsSaving(false);
    }
  };

  const handleGeneratePDF = async () => {
    if (!currentCV) return;

    try {
      await generatePDF({
        cv_id: currentCV.id,
        template: currentCV.template,
      });
    } catch (error) {
      toast.error('Failed to generate PDF');
    }
  };

  const handlePreview = async () => {
    if (!currentCV) return;

    try {
      await generatePreview({
        cv_id: currentCV.id,
        template: currentCV.template,
      });
      setShowPreview(true);
    } catch (error) {
      toast.error('Failed to generate preview');
    }
  };

  const navigateSection = (direction: 'prev' | 'next') => {
    const newIndex =
      direction === 'prev'
        ? Math.max(0, currentSectionIndex - 1)
        : Math.min(sections.length - 1, currentSectionIndex + 1);
    setActiveSection(sections[newIndex].id);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">
            {t('common.loading')}
          </p>
        </motion.div>
      </div>
    );
  }

  if (!currentCV) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card variant="glass" padding="xl">
          <div className="text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              CV Not Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              The CV you're looking for doesn't exist or you don't have access
              to it.
            </p>
            <Button onClick={() => navigate('/dashboard')} variant="primary">
              Back to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-teal-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-teal-900/20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/dashboard')}
                leftIcon={<ChevronLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {currentCV.title}
                </h1>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  {isSaving && (
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 border border-blue-300 border-t-blue-600 rounded-full animate-spin"></div>
                      Saving...
                    </span>
                  )}
                  {isDirty && !isSaving && (
                    <span className="text-orange-500">Unsaved changes</span>
                  )}
                  {!isDirty && !isSaving && (
                    <span className="text-green-500">All changes saved</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTemplateSelector(true)}
                leftIcon={<Settings className="w-4 h-4" />}
              >
                Template
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreview}
                loading={isGeneratingPreview}
                leftIcon={<Eye className="w-4 h-4" />}
              >
                {t('common.preview')}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleGeneratePDF}
                loading={isGenerating}
                leftIcon={<Download className="w-4 h-4" />}
              >
                PDF
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSave}
                loading={isSaving}
                leftIcon={<Save className="w-4 h-4" />}
              >
                {t('common.save')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card variant="glass" padding="md" className="sticky top-24">
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                      activeSection === section.id
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-sm'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <section.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium truncate">
                      {section.label}
                    </span>
                  </button>
                ))}
              </nav>

              {/* Section Navigation */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigateSection('prev')}
                  disabled={currentSectionIndex === 0}
                  leftIcon={<ChevronLeft className="w-4 h-4" />}
                >
                  {t('common.previous')}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigateSection('next')}
                  disabled={currentSectionIndex === sections.length - 1}
                  rightIcon={<ChevronRight className="w-4 h-4" />}
                >
                  {t('common.next')}
                </Button>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <Card variant="glass" padding="lg">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      {sections[currentSectionIndex]?.label}
                    </h2>
                    <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"></div>
                  </div>

                  {CurrentSectionComponent && <CurrentSectionComponent />}
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <CVPreview
            isOpen={showPreview}
            onClose={() => setShowPreview(false)}
          />
        )}
      </AnimatePresence>

      {/* Template Selector Modal */}
      <AnimatePresence>
        {showTemplateSelector && (
          <TemplateSelector
            isOpen={showTemplateSelector}
            onClose={() => setShowTemplateSelector(false)}
            currentTemplate={currentCV.template}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default CVBuilder;
