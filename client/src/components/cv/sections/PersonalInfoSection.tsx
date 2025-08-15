import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useCVStore } from '../../../stores/cvStore';
import Input from '../../ui/Input';
import TextArea from '../../ui/TextArea';

const PersonalInfoSection = () => {
  const { t } = useTranslation();
  const { currentCV, updatePersonalInfo } = useCVStore();

  const personalInfo = currentCV?.personal_info || {
    full_name: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
  };

  const handleChange = (field: string, value: string) => {
    updatePersonalInfo({
      ...personalInfo,
      [field]: value,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Basic Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label={t('cv.personalInfo.fullName')}
          value={personalInfo.full_name}
          onChange={(e) => handleChange('full_name', e.target.value)}
          leftIcon={<User className="w-5 h-5" />}
          placeholder="John Doe"
        />

        <Input
          label={t('cv.personalInfo.email')}
          type="email"
          value={personalInfo.email}
          onChange={(e) => handleChange('email', e.target.value)}
          leftIcon={<Mail className="w-5 h-5" />}
          placeholder="john@example.com"
        />

        <Input
          label={t('cv.personalInfo.phone')}
          type="tel"
          value={personalInfo.phone || ''}
          onChange={(e) => handleChange('phone', e.target.value)}
          leftIcon={<Phone className="w-5 h-5" />}
          placeholder="+1 (555) 123-4567"
        />

        <Input
          label={t('cv.personalInfo.location')}
          value={personalInfo.location || ''}
          onChange={(e) => handleChange('location', e.target.value)}
          leftIcon={<MapPin className="w-5 h-5" />}
          placeholder="New York, NY"
        />
      </div>

      {/* Online Presence */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Online Presence
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label={t('cv.personalInfo.website')}
            type="url"
            value={personalInfo.website || ''}
            onChange={(e) => handleChange('website', e.target.value)}
            leftIcon={<Globe className="w-5 h-5" />}
            placeholder="https://johndoe.com"
          />

          <Input
            label={t('cv.personalInfo.linkedin')}
            type="url"
            value={personalInfo.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            leftIcon={<Linkedin className="w-5 h-5" />}
            placeholder="https://linkedin.com/in/johndoe"
          />

          <Input
            label={t('cv.personalInfo.github')}
            type="url"
            value={personalInfo.github || ''}
            onChange={(e) => handleChange('github', e.target.value)}
            leftIcon={<Github className="w-5 h-5" />}
            placeholder="https://github.com/johndoe"
            fullWidth={false}
            className="md:col-span-2"
          />
        </div>
      </div>

      {/* Professional Summary */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {t('cv.personalInfo.summary')}
        </h3>
        
        <TextArea
          value={personalInfo.summary || ''}
          onChange={(e) => handleChange('summary', e.target.value)}
          placeholder="Write a compelling professional summary that highlights your key skills, experience, and career objectives..."
          rows={4}
          maxLength={500}
          showCount
        />
      </div>
    </motion.div>
  );
};

export default PersonalInfoSection;