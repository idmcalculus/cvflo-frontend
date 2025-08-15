import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { useCVStore } from '../stores/cvStore';
import type { CV } from '../types';
import { toast } from 'react-hot-toast';

export const useCV = (id?: string) => {
  const queryClient = useQueryClient();
  const { setCurrentCV, markClean } = useCVStore();

  const query = useQuery({
    queryKey: ['cv', id],
    queryFn: () => id ? apiClient.getCV(id) : null,
    enabled: !!id,
  });

  // Handle data changes using useEffect instead of deprecated onSuccess
  React.useEffect(() => {
    if (query.data) {
      setCurrentCV(query.data);
      markClean();
    }
  }, [query.data, setCurrentCV, markClean]);

  const createMutation = useMutation({
    mutationFn: (data: Partial<CV>) => apiClient.createCV(data),
    onSuccess: (data) => {
      setCurrentCV(data);
      markClean();
      queryClient.invalidateQueries({ queryKey: ['cvs'] });
      toast.success('CV created successfully!');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CV> }) => 
      apiClient.updateCV(id, data),
    onSuccess: (data) => {
      setCurrentCV(data);
      markClean();
      queryClient.setQueryData(['cv', data.id], data);
      queryClient.invalidateQueries({ queryKey: ['cvs'] });
      toast.success('CV updated successfully!');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.deleteCV(id),
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: ['cv', id] });
      queryClient.invalidateQueries({ queryKey: ['cvs'] });
      toast.success('CV deleted successfully!');
    },
  });

  return {
    cv: query.data,
    isLoading: query.isLoading,
    error: query.error,
    createCV: createMutation.mutate,
    updateCV: updateMutation.mutate,
    deleteCV: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};

export const useCVs = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['cvs', page, limit],
    queryFn: () => apiClient.getCVs(page, limit),
  });
};

export const useCVTemplates = () => {
  return useQuery({
    queryKey: ['cv-templates'],
    queryFn: () => apiClient.getCVTemplates(),
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
};