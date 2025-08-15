import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, AlertCircle, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  success,
  hint,
  size = 'md',
  leftIcon,
  rightIcon,
  type = 'text',
  fullWidth = true,
  loading = false,
  className,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  const baseClasses = "block w-full rounded-xl border-0 bg-white/10 backdrop-blur-sm ring-1 ring-inset transition-all duration-200 placeholder:text-gray-400 dark:bg-gray-900/20 dark:placeholder:text-gray-500";
  
  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-sm",
    lg: "px-5 py-4 text-base",
  };

  const stateClasses = error 
    ? "ring-red-300 dark:ring-red-800 focus:ring-red-500 dark:focus:ring-red-400"
    : success
    ? "ring-green-300 dark:ring-green-800 focus:ring-green-500 dark:focus:ring-green-400"
    : isFocused
    ? "ring-blue-500 dark:ring-blue-400 shadow-lg shadow-blue-500/25"
    : "ring-gray-300 dark:ring-gray-600 hover:ring-gray-400 dark:hover:ring-gray-500";

  const iconPadding = leftIcon ? "pl-12" : rightIcon || isPassword ? "pr-12" : "";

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
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <div className={cn(
              "text-gray-400",
              isFocused && "text-blue-500",
              error && "text-red-500",
              success && "text-green-500"
            )}>
              {leftIcon}
            </div>
          </div>
        )}

        <motion.input
          ref={ref}
          type={inputType}
          className={cn(
            baseClasses,
            sizeClasses[size],
            stateClasses,
            iconPadding,
            loading && "opacity-50 cursor-not-allowed",
            className
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={loading}
          {...props}
        />

        {(rightIcon || isPassword || error || success) && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-4">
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
            
            {isPassword && !error && !success && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            )}
            
            {rightIcon && !isPassword && !error && !success && (
              <div className={cn(
                "text-gray-400",
                isFocused && "text-blue-500"
              )}>
                {rightIcon}
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {(error || success || hint) && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-sm"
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
    </div>
  );
});

Input.displayName = 'Input';

export default Input;