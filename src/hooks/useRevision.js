import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import { 
  markRevisionComplete,
  undoRevisionComplete,
  deleteRevision,
  addToRevisionQueue
} from '../services/firestoreService';
import { getTodayDate } from '../utils/dateUtils';

export const useRevision = () => {
  const { currentUser } = useContext(AuthContext);
  const { revisions, refreshData } = useContext(AppContext);
  const [updating, setUpdating] = useState(false);

  const completeRevision = async (revisionId) => {
    if (!currentUser) return { success: false, error: 'Not authenticated' };
    
    setUpdating(true);
    const result = await markRevisionComplete(revisionId);
    setUpdating(false);
    
    if (result.success) {
      refreshData();
    }
    
    return result;
  };

  const undoCompletion = async (revisionId) => {
    if (!currentUser) return { success: false, error: 'Not authenticated' };
    
    setUpdating(true);
    const result = await undoRevisionComplete(revisionId);
    setUpdating(false);
    
    if (result.success) {
      refreshData();
    }
    
    return result;
  };

  const removeRevision = async (revisionId) => {
    if (!currentUser) return { success: false, error: 'Not authenticated' };
    
    setUpdating(true);
    const result = await deleteRevision(revisionId);
    setUpdating(false);
    
    if (result.success) {
      refreshData();
    }
    
    return result;
  };

  const addNewRevision = async (topic, subject = '') => {
    if (!currentUser) return { success: false, error: 'Not authenticated' };
    
    setUpdating(true);
    const today = getTodayDate();
    const result = await addToRevisionQueue(currentUser.uid, topic, today, subject);
    setUpdating(false);
    
    if (result.success) {
      refreshData();
    }
    
    return result;
  };

  const getTodayRevisionsCount = () => {
    return revisions.filter(rev => rev.status === 'pending').length;
  };

  const getCompletedRevisionsCount = () => {
    return revisions.filter(rev => rev.status === 'completed').length;
  };

  return {
    revisions,
    completeRevision,
    undoCompletion,
    removeRevision,
    addNewRevision,
    getTodayRevisionsCount,
    getCompletedRevisionsCount,
    updating
  };
};