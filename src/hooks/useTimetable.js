import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import { updateBlockStatus, undoBlockCompletion, addLearntTopic } from '../services/firestoreService';
import { getTodayDate } from '../utils/dateUtils';

export const useTimetable = () => {
  const { currentUser } = useContext(AuthContext);
  const { dailySchedule, refreshData } = useContext(AppContext);
  const [updating, setUpdating] = useState(false);

  const completeBlock = async (scheduleId, status, notes = '', topicsArray = []) => {
    if (!currentUser) {
      console.error('User not authenticated');
      return { success: false, error: 'Not authenticated' };
    }
    
    console.log('=== COMPLETING BLOCK ===');
    console.log('Schedule ID:', scheduleId);
    console.log('Status:', status);
    console.log('Notes:', notes);
    console.log('Topics Array:', topicsArray);
    
    setUpdating(true);
    
    try {
      // Update block status with topics array
      const result = await updateBlockStatus(scheduleId, status, notes, topicsArray);
      console.log('Block update result:', result);
      
      if (result.success && topicsArray.length > 0) {
        const today = getTodayDate();
        console.log('Today date:', today);
        console.log('Current user ID:', currentUser.uid);
        
        // Add each topic to learnt topics collection
        for (const topicItem of topicsArray) {
          if (topicItem.topic && topicItem.topic.trim() !== '') {
            console.log('Adding learnt topic:', {
              topic: topicItem.topic,
              subject: topicItem.subject,
              date: today
            });
            
            const addResult = await addLearntTopic(
              currentUser.uid,
              topicItem.topic,
              topicItem.subject || '',
              today,
              'block_completion',
              scheduleId
            );
            
            console. log('Add learnt topic result:', addResult);
            
            if (! addResult.success) {
              console.error('Failed to add topic:', addResult.error);
            }
          }
        }
        
        console.log('All topics processed');
      }
      
      // Refresh data
      console.log('Refreshing app data...');
      refreshData();
      
      setUpdating(false);
      return { success: true };
    } catch (error) {
      console.error('Error completing block:', error);
      setUpdating(false);
      return { success:  false, error };
    }
  };

  const undoBlock = async (scheduleId) => {
    if (!currentUser) {
      console.error('User not authenticated');
      return { success: false, error: 'Not authenticated' };
    }
    
    setUpdating(true);
    
    try {
      const result = await undoBlockCompletion(scheduleId);
      
      if (result.success) {
        refreshData();
      }
      
      setUpdating(false);
      return result;
    } catch (error) {
      console.error('Error undoing block:', error);
      setUpdating(false);
      return { success: false, error };
    }
  };

  const getBlockById = (blockId) => {
    return dailySchedule.find(block => block.blockId === blockId);
  };

  const getCompletedBlocksCount = () => {
    return dailySchedule.filter(block => block.status === 'completed').length;
  };

  const getPendingBlocksCount = () => {
    return dailySchedule.filter(block => block. status === 'pending').length;
  };

  return {
    dailySchedule,
    completeBlock,
    undoBlock,
    getBlockById,
    getCompletedBlocksCount,
    getPendingBlocksCount,
    updating
  };
};