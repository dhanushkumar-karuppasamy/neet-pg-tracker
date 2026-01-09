import React from 'react';

const NotificationBanner = ({ notification, onClose }) => {
  if (!notification) return null;

  const { type, message } = notification;

  const bgColor = {
    success: 'bg-green-100 border-green-500',
    error: 'bg-red-100 border-red-500',
    warning: 'bg-yellow-100 border-yellow-500',
    info: 'bg-blue-100 border-blue-500',
  }[type] || 'bg-gray-100 border-gray-500';

  return (
    <div className={`${bgColor} border-l-4 p-4 mb-4 rounded-md shadow-md`}>
      <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-gray-800">{message}</p>
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-gray-800 font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default NotificationBanner;
