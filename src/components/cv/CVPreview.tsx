import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { usePDF } from '../../hooks/usePDF';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface CVPreviewProps {
  isOpen: boolean;
  onClose: () => void;
}

const CVPreview: React.FC<CVPreviewProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const { previewData, generatePDF, isGenerating } = usePDF();

  const handleDownload = async () => {
    // Implementation for PDF download
    console.log('Downloading PDF...');
  };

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
            className="w-full max-w-4xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Card variant="glass" padding="none" className="h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  CV Preview
                </h2>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDownload}
                    loading={isGenerating}
                    leftIcon={<Download className="w-4 h-4" />}
                  >
                    Download PDF
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Preview Content */}
              <div className="p-6 overflow-auto max-h-[calc(90vh-120px)]">
                {previewData?.html ? (
                  <div 
                    className="bg-white rounded-lg shadow-lg p-8 mx-auto max-w-2xl"
                    dangerouslySetInnerHTML={{ __html: previewData.html }}
                  />
                ) : (
                  <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                      <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-gray-600 dark:text-gray-400">
                        Generating preview...
                      </p>
                    </div>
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

export default CVPreview;