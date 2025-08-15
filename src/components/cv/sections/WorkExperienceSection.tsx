import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, GripVertical, Calendar, MapPin, Building } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useCVStore } from '../../../stores/cvStore';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import TextArea from '../../ui/TextArea';
import Card from '../../ui/Card';
import Switch from '../../ui/Switch';

const WorkExperienceSection = () => {
  const { t } = useTranslation();
  const { 
    currentCV, 
    addWorkExperience, 
    updateWorkExperience, 
    removeWorkExperience,
    reorderWorkExperience 
  } = useCVStore();

  const workExperience = currentCV?.work_experience || [];

  const handleAdd = () => {
    addWorkExperience();
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateWorkExperience(id, { [field]: value });
  };

  const handleRemove = (id: string) => {
    removeWorkExperience(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <p className="text-gray-600 dark:text-gray-400">
          Add your work experience in reverse chronological order (most recent first).
        </p>
        <Button
          variant="primary"
          size="sm"
          onClick={handleAdd}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Experience
        </Button>
      </div>

      <AnimatePresence>
        {workExperience.map((experience, index) => (
          <motion.div
            key={experience.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            layout
          >
            <Card variant="outline" padding="lg" className="relative">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-2">
                  <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Experience #{index + 1}
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemove(experience.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Position and Company */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label={t('cv.workExperience.position')}
                    value={experience.position}
                    onChange={(e) => handleUpdate(experience.id, 'position', e.target.value)}
                    leftIcon={<Building className="w-5 h-5" />}
                    placeholder="Software Engineer"
                  />

                  <Input
                    label={t('cv.workExperience.company')}
                    value={experience.company}
                    onChange={(e) => handleUpdate(experience.id, 'company', e.target.value)}
                    leftIcon={<Building className="w-5 h-5" />}
                    placeholder="Tech Company Inc."
                  />
                </div>

                {/* Location */}
                <Input
                  label={t('cv.workExperience.location')}
                  value={experience.location || ''}
                  onChange={(e) => handleUpdate(experience.id, 'location', e.target.value)}
                  leftIcon={<MapPin className="w-5 h-5" />}
                  placeholder="San Francisco, CA"
                />

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label={t('cv.workExperience.startDate')}
                    type="month"
                    value={experience.start_date}
                    onChange={(e) => handleUpdate(experience.id, 'start_date', e.target.value)}
                    leftIcon={<Calendar className="w-5 h-5" />}
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {t('cv.workExperience.current')}
                      </label>
                      <Switch
                        checked={experience.current}
                        onCheckedChange={(checked) => {
                          handleUpdate(experience.id, 'current', checked);
                          if (checked) {
                            handleUpdate(experience.id, 'end_date', '');
                          }
                        }}
                      />
                    </div>
                    
                    {!experience.current && (
                      <Input
                        label={t('cv.workExperience.endDate')}
                        type="month"
                        value={experience.end_date || ''}
                        onChange={(e) => handleUpdate(experience.id, 'end_date', e.target.value)}
                        leftIcon={<Calendar className="w-5 h-5" />}
                      />
                    )}
                  </div>
                </div>

                {/* Description */}
                <TextArea
                  label={t('cv.workExperience.description')}
                  value={experience.description}
                  onChange={(e) => handleUpdate(experience.id, 'description', e.target.value)}
                  placeholder="Describe your role, responsibilities, and key achievements..."
                  rows={4}
                  maxLength={1000}
                  showCount
                />

                {/* Achievements */}
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Key Achievements (Optional)
                  </label>
                  <TextArea
                    value={experience.achievements?.join('\n') || ''}
                    onChange={(e) => {
                      const achievements = e.target.value.split('\n').filter(a => a.trim());
                      handleUpdate(experience.id, 'achievements', achievements);
                    }}
                    placeholder="• Increased team productivity by 30%&#10;• Led a team of 5 developers&#10;• Implemented new CI/CD pipeline"
                    rows={3}
                    hint="Enter each achievement on a new line"
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      {workExperience.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Building className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            No work experience added yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Add your professional experience to showcase your career journey.
          </p>
          <Button
            variant="primary"
            onClick={handleAdd}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Your First Experience
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default WorkExperienceSection;