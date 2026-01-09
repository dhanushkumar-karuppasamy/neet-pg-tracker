import React from 'react';
import TimeBlock from './TimeBlock';
import { useTimetable } from '../../hooks/useTimetable';
import { TIMETABLE_BLOCKS } from '../../utils/constants';

const TimetableView = () => {
  const { dailySchedule, completeBlock, undoBlock, updating } = useTimetable();

  // Sort timetable blocks by start time (ascending order)
  const sortedBlocks = [...TIMETABLE_BLOCKS].sort((a, b) => {
    return a.startTime.localeCompare(b.startTime);
  });

  // Create a map of schedule data by blockId
  const scheduleMap = {};
  dailySchedule.forEach(item => {
    scheduleMap[item.blockId] = item;
  });

  return (
    <div className="space-y-3">
      {sortedBlocks.map((block) => {
        // If it's a break block, render as non-interactive
        if (block.type === 'break') {
          return (
            <div 
              key={block.id}
              className="bg-gray-100 border-2 border-gray-300 rounded-xl p-4 opacity-75"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">☕</span>
                <div>
                  <h3 className="text-lg font-bold text-gray-700">
                    {block.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {block.startTime} - {block.endTime} ({block.duration} min)
                  </p>
                </div>
              </div>
            </div>
          );
        }

        // For trackable blocks
        const scheduleData = scheduleMap[block.id];
        
        if (!scheduleData) {
          return null; // Skip if not in schedule
        }

        return (
          <TimeBlock
            key={block.id}
            block={{
              ...block,
              ...scheduleData,
              scheduleId: scheduleData.id, // Preserve the full document ID
              blockId: block.id // Keep the block ID separate
            }}
            onComplete={completeBlock}
            onUndo={undoBlock}
          />
        );
      })}
      
      {updating && (
        <div className="fixed bottom-20 right-4 bg-primary text-white px-4 py-2 rounded-lg shadow-lg z-50">
          Updating...
        </div>
      )}
    </div>
  );
};

export default TimetableView;