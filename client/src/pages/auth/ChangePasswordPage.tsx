import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';

import { apiClient } from '../../lib/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/\d/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type ChangePasswordForm = z.infer<typeof changePasswordSchema>;

const ChangePasswordPage = () => {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordForm) => {
    try {
      await apiClient.changePassword({
        old_password: data.currentPassword,
        new_password: data.password,
      });
      
      toast.success(t('auth.changePassword.passwordChanged'));
      reset(); // Clear the form
    } catch (error: any) {
      if (error.status === 400) {
        toast.error(t('auth.changePassword.incorrectPassword'));
      } else {
        toast.error(error.message || 'Failed to change password');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="glass" padding="xl">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4"
              >
                <Shield className="w-8 h-8 text-white" />
              </motion.div>
              
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {t('auth.changePassword.title')}
              </h1>
              
              <p className="text-gray-600 dark:text-gray-400">
                {t('auth.changePassword.subtitle')}
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                {...register('currentPassword')}
                type="password"
                label={t('auth.changePassword.currentPassword')}
                placeholder="Enter current password"
                leftIcon={<Lock className="w-5 h-5" />}
                error={errors.currentPassword?.message}
                autoComplete="current-password"
              />

              <Input
                {...register('password')}
                type="password"
                label={t('auth.changePassword.newPassword')}
                placeholder="Enter new password"
                leftIcon={<Lock className="w-5 h-5" />}
                error={errors.password?.message}
                autoComplete="new-password"
              />

              <Input
                {...register('confirmPassword')}
                type="password"
                label={t('auth.changePassword.confirmNewPassword')}
                placeholder="Confirm new password"
                leftIcon={<Lock className="w-5 h-5" />}
                error={errors.confirmPassword?.message}
                autoComplete="new-password"
              />

              <Button 
                type="submit" 
                className="w-full" 
                disabled={isSubmitting}
              >
                {isSubmitting ? t('common.loading') : t('auth.changePassword.changePassword')}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ChangePasswordPage;