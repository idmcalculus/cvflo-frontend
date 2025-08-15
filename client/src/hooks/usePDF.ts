import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import type { PDFDocument } from '../types';
import { toast } from 'react-hot-toast';

export const usePDF = () => {
  const queryClient = useQueryClient();

  const generateMutation = useMutation({
    mutationFn: (data: { cv_id: string; template: string }) => 
      apiClient.generatePDF(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pdfs'] });
      toast.success('PDF generated successfully!');
    },
  });

  const previewMutation = useMutation({
    mutationFn: (data: { cv_id: string; template: string }) => 
      apiClient.generatePreview(data),
  });

  const generateFromHTMLMutation = useMutation({
    mutationFn: (data: { html: string; template: string }) => 
      apiClient.generatePDFFromHTML(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pdfs'] });
      toast.success('PDF generated from HTML successfully!');
    },
  });

  return {
    generatePDF: generateMutation.mutate,
    generatePreview: previewMutation.mutate,
    generateFromHTML: generateFromHTMLMutation.mutate,
    isGenerating: generateMutation.isPending,
    isGeneratingPreview: previewMutation.isPending,
    isGeneratingFromHTML: generateFromHTMLMutation.isPending,
    previewData: previewMutation.data,
    error: generateMutation.error || previewMutation.error || generateFromHTMLMutation.error,
  };
};

export const usePDFs = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['pdfs', page, limit],
    queryFn: () => apiClient.getPDFs(page, limit),
  });
};

export const usePDFTemplates = () => {
  return useQuery({
    queryKey: ['pdf-templates'],
    queryFn: () => apiClient.getPDFTemplates(),
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
};