import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  PlusCircle, 
  FileText, 
  Download, 
  Eye, 
  Palette,
  BarChart3,
  Users,
  TrendingUp,
  Calendar,
  Settings,
  Search
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDate } from 'date-fns';

import { useAuthStore } from '../stores/authStore';
import { useCVs } from '../hooks/useCV';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import QueryErrorFallback from '../components/QueryErrorFallback';

const DashboardPage = () => {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const { data: cvsData, isLoading, error } = useCVs();

  if (error) {
    return (
      <div className="min-h-screen p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <QueryErrorFallback error={error} queryKey={['cvs', 1, 10]} />
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: t('dashboard.stats.totalCVs'),
      value: cvsData?.count || 0,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      title: t('dashboard.stats.downloads'),
      value: '47',
      icon: Download,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      title: t('dashboard.stats.views'),
      value: '1.2K',
      icon: Eye,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    },
    {
      title: t('dashboard.stats.templates'),
      value: '6',
      icon: Palette,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    },
  ];

  const quickActions = [
    {
      title: t('dashboard.createNewCV'),
      description: 'Start building a new professional CV',
      icon: PlusCircle,
      href: '/cv/new',
      color: 'from-blue-600 to-blue-700',
    },
    {
      title: t('dashboard.browseTemplates'),
      description: 'Explore our collection of templates',
      icon: Palette,
      href: '/templates',
      color: 'from-purple-600 to-purple-700',
    },
    {
      title: t('dashboard.viewAnalytics'),
      description: 'See how your CVs are performing',
      icon: BarChart3,
      href: '/analytics',
      color: 'from-green-600 to-green-700',
    },
    {
      title: 'Settings',
      description: 'Customize your account preferences',
      icon: Settings,
      href: '/settings',
      color: 'from-gray-600 to-gray-700',
    },
  ];

  return (
    <div className="min-h-screen p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
              {t('dashboard.welcome', { name: user?.first_name || 'there' })}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Let's create something amazing today.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Input
              placeholder={t('common.search')}
              leftIcon={<Search className="w-5 h-5" />}
              className="w-64"
            />
            <Link to="/cv/new">
              <Button variant="primary" leftIcon={<PlusCircle className="w-5 h-5" />}>
                {t('dashboard.createNewCV')}
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <Card key={index} variant="glass" padding="lg" hover>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            {t('dashboard.quickActions')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.href}>
                <Card variant="glass" padding="lg" hover className="h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} flex items-center justify-center mb-4`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {action.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {action.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Recent CVs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {t('dashboard.recentCVs')}
            </h2>
            <Link to="/cvs">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Card key={i} variant="glass" padding="lg">
                  <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                  </div>
                </Card>
              ))}
            </div>
          ) : cvsData?.results?.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cvsData.results.slice(0, 6).map((cv) => (
                <Link key={cv.id} to={`/cv/${cv.id}`}>
                  <Card variant="glass" padding="lg" hover className="h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                          {cv.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Template: {cv.template}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>Updated {formatDate(new Date(cv.updated_at), 'MMM d, yyyy')}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card variant="glass" padding="xl">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {t('dashboard.noCVs')}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {t('dashboard.noCVsSubtext')}
                </p>
                <Link to="/cv/new">
                  <Button variant="primary" leftIcon={<PlusCircle className="w-5 h-5" />}>
                    {t('dashboard.getStarted')}
                  </Button>
                </Link>
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;