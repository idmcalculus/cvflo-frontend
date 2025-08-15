import React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { APIError } from '../lib/api';
import NetworkErrorFallback from './NetworkErrorFallback';

interface QueryErrorFallbackProps {
  error: unknown;
  onRetry?: () => void;
  queryKey?: unknown[];
}

export const QueryErrorFallback: React.FC<QueryErrorFallbackProps> = ({
  error,
  onRetry,
  queryKey,
}) => {
  const queryClient = useQueryClient();

  const handleRetry = () => {
    if (queryKey) {
      queryClient.invalidateQueries({ queryKey });
    }
    onRetry?.();
  };

  // Handle network errors
  if (error instanceof APIError && error.status === 0) {
    return (
      <NetworkErrorFallback
        onRetry={handleRetry}
        title="Connection Problem"
        message="We're having trouble connecting to our servers. Please check your internet connection and try again."
      />
    );
  }

  // Handle server errors
  if (error instanceof APIError && error.status >= 500) {
    return (
      <NetworkErrorFallback
        onRetry={handleRetry}
        title="Server Error"
        message="Our servers are experiencing issues. Please try again in a few moments."
      />
    );
  }

  // Handle other errors
  if (error instanceof APIError) {
    return (
      <NetworkErrorFallback
        onRetry={handleRetry}
        title="Something went wrong"
        message={error.message || "An unexpected error occurred. Please try again."}
      />
    );
  }

  // Fallback for unknown errors
  return (
    <NetworkErrorFallback
      onRetry={handleRetry}
      title="Unexpected Error"
      message="An unexpected error occurred. Please try refreshing the page."
    />
  );
};

export default QueryErrorFallback;