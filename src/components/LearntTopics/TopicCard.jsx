import React, { useState } from 'react';
import TopicDetailModal from './TopicDetailModal';

const TopicCard = ({ topic, onRefresh }) => {
  const [showDetail, setShowDetail] = useState(false);

  const getSourceIcon = () => {
    return topic.source === 'manual' ? '✏️' : '📅';
  };

  const getSourceLabel = () => {
    return topic.source === 'manual' ?  'Manually Added' : 'From Timetable';
  };

  return (
    <>
      <div 
        onClick={() => setShowDetail(true)}
        className="bg-white border-2 border-gray-200 hover:border-primary rounded-xl p-4 cursor-pointer transition duration-200 hover:shadow-lg"
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-800 mb-1">
              {topic.topic}
            </h3>
            
            {topic.subject && (
              <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                {topic.subject}
              </span>
            )}
          </div>
          
          <span className="text-2xl ml-2">{getSourceIcon()}</span>
        </div>
        
        <div className="text-sm text-gray-600 space-y-1 mt-3">
          <p>
            <span className="font-semibold">Learnt: </span>{' '}
            {new Date(topic.learntDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
          
          <p>
            <span className="font-semibold">Revisions:</span>{' '}
            <span className="text-primary font-bold">{topic.revisionCount || 0}</span>
          </p>
          
          <p className="text-xs text-gray-500 italic">
            {getSourceLabel()}
          </p>
        </div>
      </div>

      {showDetail && (
        <TopicDetailModal
          topic={topic}
          onClose={() => setShowDetail(false)}
          onRefresh={onRefresh}
        />
      )}
    </>
  );
};

export default TopicCard;