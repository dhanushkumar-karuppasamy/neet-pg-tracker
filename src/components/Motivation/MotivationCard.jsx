import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

const MotivationCard = () => {
  const { motivation } = useContext(AppContext);

  return (
    <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl shadow-lg p-6 text-white mb-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-semibold uppercase tracking-wide mb-2 opacity-90">
            Today's Manifestation
          </h3>
          <p className="text-2xl md:text-3xl font-bold leading-tight">
            {motivation || 'Loading...'}
          </p>
        </div>
        
        <div className="ml-4">
          <span className="text-6xl animate-pulse">✨</span>
        </div>
      </div>
      
      <div className="mt-4 flex items-center space-x-2 text-sm opacity-90">
        <span>🔥</span>
        <p className="font-medium">Believe it.  Achieve it. Own it.</p>
      </div>
    </div>
  );
};

export default MotivationCard;