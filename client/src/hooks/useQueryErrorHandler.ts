import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { APIError } from '../lib/api';

export const useQueryErrorHandler = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const onError = (error: any) => {
      if (error instanceof APIError) {
        // Don't show toast for network errors - let UI components handle them
        if (error.status === 0) {
          return;
        }
        
        // Show different messages based on error type
        if (error.status >= 500) {
          toast.error('Server error. Please try again later.');
        } else if (error.status === 401) {
          toast.error('Please log in to continue.');
        } else if (error.status === 403) {
          toast.error('You don\'t have permission to access this resource.');
        } else if (error.status === 404) {
          toast.error('The requested resource was not found.');
        } else {
          toast.error(error.message || 'An error occurred.');
        }
      } else {
        toast.error('An unexpected error occurred.');
      }
    };

    // Set up global error handler for queries
    queryClient.setDefaultOptions({
      queries: {
        ...queryClient.getDefaultOptions().queries,
        retry: (failureCount, error: any) => {
          // Don't retry for 4xx errors (client errors)
          if (error?.status >= 400 && error?.status < 500) {
            return false;
          }
          // Retry up to 2 times for network/server errors
          return failureCount < 2;
        },
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      },
      mutations: {
        ...queryClient.getDefaultOptions().mutations,
        retry: false,
        onError,
      },
    });

    return () => {
      // Clean up if needed
    };
  }, [queryClient]);
};

export default useQueryErrorHandler;