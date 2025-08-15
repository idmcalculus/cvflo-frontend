import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useCVStore } from '../../stores/cvStore';
import { useCVTemplates } from '../../hooks/useCV';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface TemplateSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  currentTemplate: string;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ 
  isOpen, 
  onClose, 
  currentTemplate 
}) => {
  const { t } = useTranslation();
  const { updateCV } = useCVStore();
  const { data: templates, isLoading } = useCVTemplates();

  const handleSelectTemplate = (templateId: string) => {
    updateCV({ template: templateId });
    onClose();
  };

  // Mock templates if API data is not available
  const mockTemplates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and contemporary design',
      category: 'modern',
      preview_url: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      features: ['ATS-friendly', 'Clean layout', 'Professional'],
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional and professional',
      category: 'classic',
      preview_url: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      features: ['Traditional', 'Conservative', 'Timeless'],
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Bold and eye-catching design',
      category: 'creative',
      preview_url: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      features: ['Creative', 'Colorful', 'Unique'],
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Simple and elegant',
      category: 'modern',
      preview_url: 'https://images.pexels.com/photos/590018/pexels-photo-590018.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      features: ['Minimal', 'Clean', 'Elegant'],
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Corporate and business-focused',
      category: 'professional',
      preview_url: 'https://images.pexels.com/photos/590024/pexels-photo-590024.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      features: ['Corporate', 'Professional', 'Business'],
    },
    {
      id: 'academic',
      name: 'Academic',
      description: 'Perfect for academic positions',
      category: 'academic',
      preview_url: 'https://images.pexels.com/photos/590026/pexels-photo-590026.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      features: ['Academic', 'Detailed', 'Research-focused'],
    },
  ];

  const displayTemplates = Array.isArray(templates) ? templates : mockTemplates;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-6xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Card variant="glass" padding="none" className="h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    Choose Template
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Select a template that best represents your professional style
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Templates Grid */}
              <div className="p-6 overflow-auto max-h-[calc(90vh-120px)]">
                {isLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                      <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-gray-600 dark:text-gray-400">
                        Loading templates...
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayTemplates.map((template) => (
                      <motion.div
                        key={template.id}
                        whileHover={{ y: -5 }}
                        className="group cursor-pointer"
                        onClick={() => handleSelectTemplate(template.id)}
                      >
                        <Card 
                          variant={currentTemplate === template.id ? "elevated" : "outline"} 
                          padding="md"
                          className={`relative transition-all duration-200 ${
                            currentTemplate === template.id 
                              ? 'ring-2 ring-blue-500 dark:ring-blue-400' 
                              : 'hover:shadow-lg'
                          }`}
                        >
                          {/* Selected Indicator */}
                          {currentTemplate === template.id && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center z-10"
                            >
                              <Check className="w-4 h-4 text-white" />
                            </motion.div>
                          )}

                          {/* Template Preview */}
                          <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-800 rounded-lg mb-4 overflow-hidden">
                            <img
                              src={template.preview_url}
                              alt={template.name}
                              className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            />
                          </div>

                          {/* Template Info */}
                          <div className="space-y-2">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                              {template.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {template.description}
                            </p>
                            
                            {/* Features */}
                            <div className="flex flex-wrap gap-1">
                              {(template.features || []).slice(0, 3).map((feature) => (
                                <span
                                  key={feature}
                                  className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full"
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TemplateSelector;