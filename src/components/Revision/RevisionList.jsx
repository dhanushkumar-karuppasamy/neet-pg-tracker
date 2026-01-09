import React from 'react';
import { useRevision } from '../../hooks/useRevision';
import RevisionItem from './RevisionItem';

const RevisionList = () => {
  const { revisions, completeRevision, undoCompletion, removeRevision } = useRevision();

  // Separate pending and completed revisions
  const pendingRevisions = revisions.filter(rev => rev.status === 'pending');
  const completedRevisions = revisions.filter(rev => rev.status === 'completed');

  // Sort pending revisions by date (ascending - earliest first)
  const sortedPending = [...pendingRevisions].sort((a, b) => {
    return new Date(a.revisionDate) - new Date(b.revisionDate);
  });

  // Sort completed revisions by date (most recent first)
  const sortedCompleted = [...completedRevisions].sort((a, b) => {
    return new Date(b.revisionDate) - new Date(a.revisionDate);
  });

  if (revisions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <span className="text-6xl mb-4 block">🎉</span>
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          No Revisions Scheduled
        </h3>
        <p className="text-gray-600">
          Start adding topics to your revision schedule!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pending Revisions - All dates in ascending order */}
      {sortedPending.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-blue-600 mb-3 flex items-center">
            <span className="mr-2">📚</span>
            Scheduled Revisions ({sortedPending.length})
          </h3>
          <div className="space-y-3">
            {sortedPending.map((revision) => (
              <RevisionItem
                key={revision.id}
                revision={revision}
                onComplete={completeRevision}
                onDelete={removeRevision}
                onUndo={undoCompletion}
              />
            ))}
          </div>
        </div>
      )}

      {/* Completed Revisions */}
      {sortedCompleted.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-green-600 mb-3 flex items-center">
            <span className="mr-2">✅</span>
            Completed ({sortedCompleted.length})
          </h3>
          <div className="space-y-3">
            {sortedCompleted.map((revision) => (
              <RevisionItem
                key={revision.id}
                revision={revision}
                onComplete={completeRevision}
                onDelete={removeRevision}
                onUndo={undoCompletion}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RevisionList;