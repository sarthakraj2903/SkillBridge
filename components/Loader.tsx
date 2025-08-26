
import React from 'react';

const Loader: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-base-200/50 rounded-lg">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-brand-primary mb-4"></div>
      <h2 className="text-xl font-semibold text-slate-100">Analyzing Profile...</h2>
      <p className="text-slate-400 mt-2">{message}</p>
    </div>
  );
};

export default Loader;
