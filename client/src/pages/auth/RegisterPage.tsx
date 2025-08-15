import React from 'react';
import { motion } from 'framer-motion';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Mail, Lock, ArrowRight, UserPlus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';

import { useAuthStore } from '../../stores/authStore';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import elegantOfficeImage from '@assets/generated_images/Elegant_professional_office_scene_e2da51ec.png';

const registerSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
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

type RegisterForm = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register: registerUser, isAuthenticated, isLoading } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const password = watch('password');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerUser({
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        password: data.password,
      });
      toast.success(t('auth.registerSuccess'));
    } catch (error: any) {
      // Check if this is an email verification required error
      if (error.code === 'EMAIL_VERIFICATION_REQUIRED') {
        toast.success('Account created! Please verify your email address to continue');
        // Redirect to email confirmation page with the email
        navigate(`/email-confirmation?email=${encodeURIComponent(error.email || data.email)}`);
        return;
      }
      
      toast.error(error.message || t('auth.registerError'));
    }
  };

  const getPasswordStrength = (password: string) => {
    if (!password) return { score: 0, label: '', color: '' };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels = [
      { label: t('auth.passwordWeak'), color: 'bg-red-500' },
      { label: t('auth.passwordFair'), color: 'bg-orange-500' },
      { label: t('auth.passwordGood'), color: 'bg-yellow-500' },
      { label: t('auth.passwordStrong'), color: 'bg-green-500' },
      { label: t('auth.passwordVeryStrong'), color: 'bg-green-600' },
    ];

    return { score, ...levels[Math.max(0, score - 1)] };
  };

  const passwordStrength = getPasswordStrength(password);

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
              <UserPlus className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {t('auth.createAccount')}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {t('auth.registerSubtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input
                {...register('first_name')}
                label={t('auth.firstName')}
                placeholder={t('auth.firstNamePlaceholder')}
                leftIcon={<User className="w-5 h-5" />}
                error={errors.first_name?.message}
                autoComplete="given-name"
              />

              <Input
                {...register('last_name')}
                label={t('auth.lastName')}
                placeholder={t('auth.lastNamePlaceholder')}
                leftIcon={<User className="w-5 h-5" />}
                error={errors.last_name?.message}
                autoComplete="family-name"
              />
            </div>

            <Input
              {...register('email')}
              type="email"
              label={t('auth.email')}
              placeholder={t('auth.emailPlaceholder')}
              leftIcon={<Mail className="w-5 h-5" />}
              error={errors.email?.message}
              autoComplete="email"
            />

            <div className="space-y-2">
              <Input
                {...register('password')}
                type="password"
                label={t('auth.password')}
                placeholder={t('auth.passwordPlaceholder')}
                leftIcon={<Lock className="w-5 h-5" />}
                error={errors.password?.message}
                autoComplete="new-password"
              />
              
              {password && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                        style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 min-w-fit">
                      {passwordStrength.label}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            <Input
              {...register('confirmPassword')}
              type="password"
              label={t('auth.confirmPassword')}
              placeholder={t('auth.confirmPasswordPlaceholder')}
              leftIcon={<Lock className="w-5 h-5" />}
              error={errors.confirmPassword?.message}
              autoComplete="new-password"
            />

            <div className="flex items-start">
              <input
                type="checkbox"
                required
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
              />
              <label className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                {t('auth.agreeToTerms')}{' '}
                <Link
                  to="/terms"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  {t('auth.termsOfService')}
                </Link>{' '}
                {t('auth.and')}{' '}
                <Link
                  to="/privacy"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  {t('auth.privacyPolicy')}
                </Link>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting || isLoading}
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              {t('auth.createAccount')}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              {t('auth.alreadyHaveAccount')}{' '}
              <Link
                to="/login"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
              >
                {t('auth.signIn')}
              </Link>
            </p>
          </div>
        </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;