import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, RefreshCcw, ArrowLeft, AlertTriangle, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';

import { apiClient } from '../../lib/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import emailWorkspaceImage from '@assets/generated_images/Professional_email_workspace_scene_0abfc7b2.png';

const EmailConfirmationPage = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [isResending, setIsResending] = useState(false);
  const email = searchParams.get('email') || '';

  const handleResendEmail = async () => {
    if (!email) {
      toast.error('No email address provided');
      return;
    }

    setIsResending(true);
    try {
      // Note: This would require implementing a resend endpoint on the backend
      await apiClient.verifyEmail({ token: 'resend_request' }); // Placeholder
      toast.success(t('auth.emailConfirmation.emailResent'));
    } catch (error: any) {
      toast.error(error.message || 'Failed to resend email');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={emailWorkspaceImage}
              alt="Professional email workspace"
              className="w-full h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </motion.div>

        {/* Right side - Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md mx-auto lg:mx-0"
        >
          <Card variant="glass" padding="xl">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4"
              >
                <Mail className="w-8 h-8 text-white" />
              </motion.div>
              
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {t('auth.emailConfirmation.title')}
              </h1>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {t('auth.emailConfirmation.subtitle')}
              </p>

              {email && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                    {t('auth.emailConfirmation.emailSent')}
                  </p>
                  <p className="text-blue-600 dark:text-blue-300 font-mono text-sm break-all">
                    {email}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                  {t('auth.emailConfirmation.description')}
                </p>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t('auth.emailConfirmation.checkSpam')}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t('auth.emailConfirmation.futureFeature')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {email && (
                  <Button 
                    onClick={handleResendEmail}
                    disabled={isResending}
                    variant="outline"
                    className="w-full"
                  >
                    <RefreshCcw className={`w-4 h-4 mr-2 ${isResending ? 'animate-spin' : ''}`} />
                    {t('auth.emailConfirmation.resendEmail')}
                  </Button>
                )}

                <Link to="/login" className="w-full">
                  <Button variant="ghost" className="w-full">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    {t('auth.emailConfirmation.backToLogin')}
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default EmailConfirmationPage;