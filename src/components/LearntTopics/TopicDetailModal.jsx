import React, { useState } from 'react';
import { addToRevisionQueueWithCustomDate, deleteLearntTopic } from '../../services/firestoreService';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const TopicDetailModal = ({ topic, onClose, onRefresh }) => {
  const { currentUser } = useContext(AuthContext);
  const [revisionDate, setRevisionDate] = useState('');
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToRevision = async () => {
    if (!revisionDate) {
      alert('Please select a revision date');
      return;
    }

    setAdding(true);
    
    // Use the new function with custom date
    const result = await addToRevisionQueueWithCustomDate(
      currentUser.uid,
      topic.topic,
      topic.learntDate,
      revisionDate, // Custom date selected by user
      topic.subject,
      topic.id // Link back to the learnt topic
    );

    if (result.success) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onRefresh();
        onClose(); // Close modal after success
      }, 2000);
    } else {
      alert('Failed to add to revision queue');
    }
    
    setAdding(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this topic? This action cannot be undone.')) {
      return;
    }

    setDeleting(true);
    const result = await deleteLearntTopic(topic.id);
    
    if (result.success) {
      onRefresh();
      onClose();
    } else {
      alert('Failed to delete topic');
    }
    
    setDeleting(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 my-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            Topic Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {showSuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
            ✅ Added to revision schedule!
          </div>
        )}

        {/* Topic Info */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">
            {topic.topic}
          </h3>
          
          {topic.subject && (
            <span className="inline-block bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-full mb-3">
              {topic. subject}
            </span>
          )}
          
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="bg-white rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">First Learnt On</p>
              <p className="text-lg font-bold text-gray-800">
                {new Date(topic. learntDate).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Total Revisions</p>
              <p className="text-lg font-bold text-primary">
                {topic.revisionCount || 0} times
              </p>
            </div>
          </div>
        </div>

        {/* Revision History */}
        {topic.revisionHistory && topic. revisionHistory.length > 0 && (
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-3">
              📚 Revision History
            </h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {topic.revisionHistory. map((revision, index) => (
                <div 
                  key={index}
                  className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Revision #{index + 1}
                    </p>
                    <p className="text-xs text-gray-600">
                      {new Date(revision.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <span className="text-green-600 text-xl">✓</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add to Revision Schedule */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-bold text-gray-800 mb-3">
            📅 Schedule Revision
          </h4>
          
          <div className="flex space-x-3">
            <input
              type="date"
              value={revisionDate}
              onChange={(e) => setRevisionDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            
            <button
              onClick={handleAddToRevision}
              disabled={adding || !revisionDate}
              className="bg-primary hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {adding ?  'Adding...' : 'Add to Revision'}
            </button>
          </div>
          
          <p className="text-sm text-gray-600 mt-2">
            💡 Select a date when you want to revise this topic
          </p>
        </div>

        {/* Source Info */}
        <div className="mt-6 bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Source:</span>{' '}
            {topic. source === 'manual' ? 'Manually added' : 'Added from timetable completion'}
          </p>
        </div>

        {/* Close Button */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg transition"
          >
            Close
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting || adding}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : '🗑 Delete Topic'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopicDetailModal;