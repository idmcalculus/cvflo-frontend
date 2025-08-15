import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  fullWidth?: boolean;
  showCount?: boolean;
  maxLength?: number;
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(({
  label,
  error,
  success,
  hint,
  fullWidth = true,
  showCount = false,
  maxLength,
  className,
  value,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const currentLength = typeof value === 'string' ? value.length : 0;

  const baseClasses = "block w-full rounded-xl border-0 bg-white/10 backdrop-blur-sm ring-1 ring-inset transition-all duration-200 placeholder:text-gray-400 dark:bg-gray-900/20 dark:placeholder:text-gray-500 resize-none";
  
  const stateClasses = error 
    ? "ring-red-300 dark:ring-red-800 focus:ring-red-500 dark:focus:ring-red-400"
    : success
    ? "ring-green-300 dark:ring-green-800 focus:ring-green-500 dark:focus:ring-green-400"
    : isFocused
    ? "ring-blue-500 dark:ring-blue-400 shadow-lg shadow-blue-500/25"
    : "ring-gray-300 dark:ring-gray-600 hover:ring-gray-400 dark:hover:ring-gray-500";

  return (
    <div className={cn("space-y-2", fullWidth && "w-full")}>
      {label && (
        <motion.label
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </motion.label>
      )}
      
      <div className="relative">
        <motion.textarea
          ref={ref}
          value={value}
          maxLength={maxLength}
          className={cn(
            baseClasses,
            stateClasses,
            "px-4 py-3 text-sm min-h-[100px]",
            className
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {(error || success) && (
          <div className="absolute top-3 right-3">
            {error && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-red-500"
              >
                <AlertCircle className="w-5 h-5" />
              </motion.div>
            )}
            
            {success && !error && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-green-500"
              >
                <Check className="w-5 h-5" />
              </motion.div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <AnimatePresence mode="wait">
          {(error || success || hint) && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-sm flex-1"
            >
              {error && (
                <span className="text-red-600 dark:text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </span>
              )}
              
              {success && !error && (
                <span className="text-green-600 dark:text-green-400 flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  {success}
                </span>
              )}
              
              {hint && !error && !success && (
                <span className="text-gray-500 dark:text-gray-400">
                  {hint}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {showCount && maxLength && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "text-xs ml-2",
              currentLength > maxLength * 0.9 
                ? "text-orange-500" 
                : currentLength === maxLength 
                ? "text-red-500" 
                : "text-gray-400"
            )}
          >
            {currentLength}/{maxLength}
          </motion.div>
        )}
      </div>
    </div>
  );
});

TextArea.displayName = 'TextArea';

export default TextArea;