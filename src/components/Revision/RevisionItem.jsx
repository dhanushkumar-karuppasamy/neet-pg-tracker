import React, { useState } from 'react';

const RevisionItem = ({ revision, onComplete, onDelete, onUndo }) => {
  const [completing, setCompleting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleComplete = async () => {
    setCompleting(true);
    await onComplete(revision.id);
    setCompleting(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this revision?')) {
      setDeleting(true);
      await onDelete(revision.id);
      setDeleting(false);
    }
  };

  const handleUndo = async () => {
    setCompleting(true);
    await onUndo(revision.id);
    setCompleting(false);
  };

  const isOverdue = new Date(revision.revisionDate) < new Date();

  return (
    <div className={`border-2 rounded-xl p-4 ${
      revision.status === 'completed' 
        ? 'bg-green-50 border-green-300' 
        : isOverdue
        ? 'bg-red-50 border-red-300'
        : 'bg-white border-gray-300'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-2xl">
              {revision.status === 'completed' ? '✅' : isOverdue ? '⚠️' : '📚'}
            </span>
            <h3 className="text-lg font-bold text-gray-800">
              {revision.topic}
            </h3>
          </div>
          
          {revision.subject && (
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-2">
              {revision.subject}
            </span>
          )}
          
          <div className="text-sm text-gray-600 space-y-1">
            <p>
              <span className="font-semibold">Learned on:</span>{' '}
              {new Date(revision.originalDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
            <p>
              <span className="font-semibold">Revision due:</span>{' '}
              {new Date(revision.revisionDate).toLocaleDateString('en-US', {
                month:  'short',
                day:  'numeric',
                year:  'numeric'
              })}
            </p>
          </div>
        </div>

        <div className="ml-4 flex flex-col gap-2">
          {revision.status === 'pending' && (
            <>
              <button
                onClick={handleComplete}
                disabled={completing || deleting}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50 text-sm"
              >
                {completing ? '...' : '✓ Done'}
              </button>
              <button
                onClick={handleDelete}
                disabled={completing || deleting}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50 text-sm"
              >
                {deleting ? '...' : '🗑 Delete'}
              </button>
            </>
          )}

          {revision.status === 'completed' && (
            <>
              <button
                onClick={handleUndo}
                disabled={completing || deleting}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50 text-sm"
              >
                {completing ? '...' : '↶ Undo'}
              </button>
              <button
                onClick={handleDelete}
                disabled={completing || deleting}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50 text-sm"
              >
                {deleting ? '...' : '🗑 Delete'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RevisionItem;