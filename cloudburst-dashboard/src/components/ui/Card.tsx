import React from 'react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'glass' | 'solid' | 'panel';
  gradient?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'glass', gradient, children, ...props }, ref) => {
    
    const variants = {
      glass: 'glass-card',
      panel: 'glass-panel',
      solid: 'bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm'
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          variants[variant],
          gradient && 'bg-gradient-to-br from-white/80 to-white/30 dark:from-dark-card/80 dark:to-dark-card/30',
          className
        )}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
