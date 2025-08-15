import React from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';

import { apiClient } from '../../lib/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import elegantOfficeImage from '@assets/generated_images/Elegant_professional_office_scene_e2da51ec.png';

const resetPasswordSchema = z.object({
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

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

const ResetPasswordPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordForm) => {
    if (!token) {
      toast.error(t('auth.resetPassword.invalidToken'));
      return;
    }

    try {
      await apiClient.resetPassword({
        token,
        password: data.password,
      });
      
      toast.success(t('auth.resetPassword.passwordUpdated'));
      navigate('/login');
    } catch (error: any) {
      if (error.status === 400) {
        toast.error(t('auth.resetPassword.invalidToken'));
      } else {
        toast.error(error.message || 'Failed to reset password');
      }
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card variant="glass" padding="xl" className="max-w-md mx-auto text-center">
          <div className="mb-6">
            <Lock className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Invalid Reset Link
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {t('auth.resetPassword.invalidToken')}
            </p>
          </div>
          <Link to="/forgot-password">
            <Button variant="outline" className="w-full">
              Request New Link
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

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
              src={elegantOfficeImage}
              alt="Elegant professional office"
              className="w-full h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </motion.div>

        {/* Right side - Form */}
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
                <Lock className="w-8 h-8 text-white" />
              </motion.div>
              
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {t('auth.resetPassword.title')}
              </h1>
              
              <p className="text-gray-600 dark:text-gray-400">
                {t('auth.resetPassword.subtitle')}
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                {...register('password')}
                type="password"
                label={t('auth.resetPassword.newPassword')}
                placeholder={t('auth.passwordPlaceholder')}
                leftIcon={<Lock className="w-5 h-5" />}
                error={errors.password?.message}
                autoComplete="new-password"
              />

              <Input
                {...register('confirmPassword')}
                type="password"
                label={t('auth.resetPassword.confirmNewPassword')}
                placeholder={t('auth.confirmPasswordPlaceholder')}
                leftIcon={<Lock className="w-5 h-5" />}
                error={errors.confirmPassword?.message}
                autoComplete="new-password"
              />

              <Button 
                type="submit" 
                className="w-full" 
                disabled={isSubmitting}
              >
                {isSubmitting ? t('common.loading') : t('auth.resetPassword.updatePassword')}
              </Button>

              <Link to="/login" className="block text-center">
                <Button variant="ghost" className="w-full">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {t('auth.forgotPassword.backToLogin')}
                </Button>
              </Link>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;