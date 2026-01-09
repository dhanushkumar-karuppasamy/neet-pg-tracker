import React from 'react';

const DashboardCard = ({ icon, title, value, subtitle, color = 'blue', onClick }) => {
  const colorClasses = {
    blue:  'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    red: 'from-red-500 to-red-600',
    indigo: 'from-indigo-500 to-indigo-600'
  };

  return (
    <div
      onClick={onClick}
      className={`bg-gradient-to-br ${colorClasses[color]} rounded-xl shadow-lg p-6 text-white cursor-pointer transform hover:scale-105 transition duration-200`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-4xl">{icon}</span>
        <div className="bg-white bg-opacity-20 rounded-full p-2">
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
      
      <h3 className="text-sm font-semibold uppercase tracking-wide opacity-90 mb-2">
        {title}
      </h3>
      
      <p className="text-4xl font-bold mb-1">
        {value}
      </p>
      
      {subtitle && (
        <p className="text-sm opacity-90">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default DashboardCard;