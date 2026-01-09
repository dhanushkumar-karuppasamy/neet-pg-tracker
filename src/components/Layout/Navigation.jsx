import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation = () => {
  const navLinks = [
    { path: '/', label: 'Dashboard', icon: '🏠' },
    { path: '/timetable', label: 'Timetable', icon: '📅' },
    { path:  '/mcq', label: 'MCQ', icon: '✍️' },
    { path:  '/revision', label: 'Revisions', icon: '📚' },
    { path: '/learnt-topics', label: 'Topics', icon: '📖' }, // NEW
    { path: '/analytics', label: 'Analytics', icon: '📊' }
  ];

  return (
    <nav className="bg-white border-t border-gray-200 sticky bottom-0 z-40 md:relative md:border-t-0 md:border-b md:shadow-sm overflow-x-auto">
      <div className="max-w-7xl mx-auto px-2">
        <div className="flex justify-around md:justify-start md:space-x-4 py-2">
          {navLinks.map((link) => (
            <NavLink
              key={link. path}
              to={link. path}
              className={({ isActive }) =>
                `flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 px-2 py-2 rounded-lg transition duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <span className="text-xl">{link.icon}</span>
              <span className="text-xs md:text-sm font-medium">{link.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;