import React, { useState } from 'react';
import { formatTime } from '../../utils/dateUtils';
import BlockCompletion from './BlockCompletion';

const TimeBlock = ({ block, onComplete, onUndo }) => {
  const [showCompletionForm, setShowCompletionForm] = useState(false);
  const [undoing, setUndoing] = useState(false);

  const handleUndo = async () => {
    if (window.confirm('Undo this completion and reset to pending?')) {
      setUndoing(true);
      await onUndo(block.id);
      setUndoing(false);
    }
  };

  const getStatusColor = () => {
    switch (block.status) {
      case 'completed':
        return 'bg-green-100 border-green-400';
      case 'partial':
        return 'bg-yellow-100 border-yellow-400';
      default:
        return 'bg-white border-gray-300';
    }
  };

  const getStatusIcon = () => {
    switch (block.status) {
      case 'completed':
        return '✅';
      case 'partial':
        return '⏸️';
      default:
        return '⏳';
    }
  };

  return (
    <>
      <div className={`border-2 rounded-xl p-4 ${getStatusColor()} transition duration-200`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <span className="text-2xl">{getStatusIcon()}</span>
              <h3 className="text-lg font-bold text-gray-800">
                {block.blockName}
              </h3>
            </div>
            <p className="text-sm text-gray-600">
              {formatTime(block.startTime)} - {formatTime(block.endTime)}
            </p>
          </div>
          
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: block.color || '#6B7280' }}
          ></div>
        </div>

        {block.notes && (
          <div className="bg-white bg-opacity-50 rounded-lg p-3 mb-3">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Notes:</span> {block.notes}
            </p>
          </div>
        )}

        {block.status === 'pending' && (
          <button
            onClick={() => setShowCompletionForm(true)}
            className="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Mark as Complete
          </button>
        )}

        {block.status !== 'pending' && (
          <div className="space-y-2">
            <div className="text-center py-2">
              <span className="text-sm font-semibold text-gray-600">
                {block.status === 'completed' ? '✓ Completed' : '⏸ Partially Done'}
              </span>
            </div>
            <button
              onClick={handleUndo}
              disabled={undoing}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 disabled:opacity-50 text-sm"
            >
              {undoing ? 'Undoing...' : '↶ Undo Completion'}
            </button>
          </div>
        )}
      </div>

      {showCompletionForm && (
        <BlockCompletion
          block={block}
          onClose={() => setShowCompletionForm(false)}
          onSubmit={onComplete}
        />
      )}
    </>
  );
};

export default TimeBlock;