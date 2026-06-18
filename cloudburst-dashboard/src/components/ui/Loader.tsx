import React from 'react';
import { motion } from 'framer-motion';

export const Loader: React.FC<{ fullScreen?: boolean }> = ({ fullScreen }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full"
      />
      <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 animate-pulse">
        Loading Cloudburst Data...
      </h2>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-md">
        {content}
      </div>
    );
  }

  return <div className="flex w-full h-full items-center justify-center p-8">{content}</div>;
};
