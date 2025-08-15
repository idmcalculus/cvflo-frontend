import React from 'react';
import { WifiOff, RefreshCw, AlertCircle } from 'lucide-react';
import Button from './ui/Button';

interface NetworkErrorFallbackProps {
  onRetry?: () => void;
  title?: string;
  message?: string;
  showRetry?: boolean;
}

export const NetworkErrorFallback: React.FC<NetworkErrorFallbackProps> = ({
  onRetry,
  title = "Connection Problem",
  message = "We're having trouble connecting to our servers. Please check your internet connection and try again.",
  showRetry = true,
}) => {
  const [isOnline, setIsOnline] = React.useState(navigator.onLine);

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center" data-testid="network-error">
      <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
        {isOnline ? (
          <AlertCircle className="w-8 h-8 text-destructive" />
        ) : (
          <WifiOff className="w-8 h-8 text-destructive" />
        )}
      </div>
      
      <h2 className="text-lg font-semibold text-foreground mb-2">
        {!isOnline ? "You're Offline" : title}
      </h2>
      
      <p className="text-muted-foreground mb-6 max-w-md">
        {!isOnline 
          ? "Please check your internet connection and try again."
          : message
        }
      </p>
      
      {showRetry && (
        <Button
          onClick={handleRetry}
          leftIcon={<RefreshCw className="w-4 h-4" />}
          data-testid="button-retry"
        >
          Try Again
        </Button>
      )}
      
      {!isOnline && (
        <div className="mt-4 text-sm text-muted-foreground">
          Connection status: <span className="text-destructive font-medium">Offline</span>
        </div>
      )}
    </div>
  );
};

export default NetworkErrorFallback;