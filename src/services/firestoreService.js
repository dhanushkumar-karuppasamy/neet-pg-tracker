import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc,
  deleteDoc,
  query, 
  where, 
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { getRevisionDate } from '../utils/dateUtils';
import { TIMETABLE_BLOCKS } from '../utils/constants';

// ==================== USER OPERATIONS ====================

export const createUser = async (userId, userData) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      ...userData,
      createdAt: serverTimestamp()
    });
    return { success:  true };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error };
  }
};

export const getUser = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      return { success: true, data:  userDoc.data() };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('Error getting user:', error);
    return { success: false, error };
  }
};

export const updateUserFCMToken = async (userId, fcmToken) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      fcmToken: fcmToken
    });
    return { success:  true };
  } catch (error) {
    console.error('Error updating FCM token:', error);
    return { success: false, error };
  }
};

// ==================== DAILY SCHEDULE OPERATIONS ====================

export const initializeDailySchedule = async (userId, date) => {
  try {
    // Filter only trackable blocks
    const trackableBlocks = TIMETABLE_BLOCKS.filter(block => block.trackable === true);
    
    const schedulePromises = trackableBlocks.map(block => {
      const scheduleId = `${date}_${block.id}`;
      return setDoc(doc(db, 'dailySchedule', scheduleId), {
        userId,
        date,
        blockId: block.id,
        blockName: block.name,
        startTime: block.startTime,
        endTime: block.endTime,
        type: block.type, // NEW: Store block type
        status: 'pending',
        notes: '',
        topics: [], // NEW: Array for multiple topics (for leftovers)
        createdAt: serverTimestamp()
      });
    });
    
    await Promise.all(schedulePromises);
    return { success: true };
  } catch (error) {
    console.error('Error initializing schedule:', error);
    return { success: false, error };
  }
};

export const getDailySchedule = async (userId, date) => {
  try {
    const q = query(
      collection(db, 'dailySchedule'),
      where('userId', '==', userId),
      where('date', '==', date)
    );
    
    const querySnapshot = await getDocs(q);
    const schedule = [];
    querySnapshot.forEach(doc => {
      schedule.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: schedule };
  } catch (error) {
    console.error('Error getting schedule:', error);
    return { success: false, error };
  }
};

// Delete all schedule documents for a user on a specific date
export const deleteScheduleForDate = async (userId, date) => {
  try {
    const q = query(
      collection(db, 'dailySchedule'),
      where('userId', '==', userId),
      where('date', '==', date)
    );
    
    const querySnapshot = await getDocs(q);
    const deletePromises = [];
    
    querySnapshot.forEach(doc => {
      deletePromises.push(deleteDoc(doc.ref));
    });
    
    await Promise.all(deletePromises);
    console.log(`Deleted ${deletePromises.length} schedule blocks`);
    return { success: true, count: deletePromises.length };
  } catch (error) {
    console.error('Error deleting schedule:', error);
    return { success: false, error };
  }
};

export const updateBlockStatus = async (scheduleId, status, notes = '', topics = []) => {
  try {
    const updateData = {
      status,
      notes,
      topics: Array.isArray(topics) ? topics : [] // Ensure array
    };
    
    if (status === 'completed' || status === 'partial') {
      updateData.completedAt = serverTimestamp();
    }
    
    await updateDoc(doc(db, 'dailySchedule', scheduleId), updateData);
    return { success: true };
  } catch (error) {
    console.error('Error updating block:', error);
    return { success: false, error };
  }
};

export const undoBlockCompletion = async (scheduleId) => {
  try {
    await updateDoc(doc(db, 'dailySchedule', scheduleId), {
      status: 'pending',
      notes: '',
      topics: [],
      completedAt: null
    });
    return { success: true };
  } catch (error) {
    console.error('Error undoing block completion:', error);
    return { success: false, error };
  }
};

// ==================== REVISION QUEUE OPERATIONS ====================

export const addToRevisionQueue = async (userId, topic, originalDate, subject = '', sourceBlockId = '') => {
  try {
    const revisionDate = getRevisionDate(originalDate);
    const revisionRef = doc(collection(db, 'revisionQueue'));
    
    await setDoc(revisionRef, {
      userId,
      topic,
      subject,
      originalDate,
      revisionDate,
      status: 'pending',
      sourceBlockId,
      createdAt: serverTimestamp()
    });
    
    return { success:  true, revisionId: revisionRef.id };
  } catch (error) {
    console.error('Error adding to revision queue:', error);
    return { success: false, error };
  }
};

export const getRevisionQueue = async (userId, date) => {
  try {
    const q = query(
      collection(db, 'revisionQueue'),
      where('userId', '==', userId),
      where('revisionDate', '==', date)
    );
    
    const querySnapshot = await getDocs(q);
    const revisions = [];
    querySnapshot.forEach(doc => {
      revisions.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: revisions };
  } catch (error) {
    console.error('Error getting revision queue:', error);
    return { success: false, error };
  }
};

export const getAllPendingRevisions = async (userId) => {
  try {
    const q = query(
      collection(db, 'revisionQueue'),
      where('userId', '==', userId),
      where('status', '==', 'pending')
    );
    
    const querySnapshot = await getDocs(q);
    const revisions = [];
    querySnapshot.forEach(doc => {
      revisions.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: revisions };
  } catch (error) {
    console.error('Error getting pending revisions:', error);
    return { success: false, error };
  }
};

export const markRevisionComplete = async (revisionId) => {
  try {
    await updateDoc(doc(db, 'revisionQueue', revisionId), {
      status: 'completed',
      completedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error marking revision complete:', error);
    return { success: false, error };
  }
};

export const undoRevisionComplete = async (revisionId) => {
  try {
    await updateDoc(doc(db, 'revisionQueue', revisionId), {
      status: 'pending',
      completedAt: null
    });
    return { success: true };
  } catch (error) {
    console.error('Error undoing revision:', error);
    return { success: false, error };
  }
};

export const deleteRevision = async (revisionId) => {
  try {
    await deleteDoc(doc(db, 'revisionQueue', revisionId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting revision:', error);
    return { success: false, error };
  }
};

// Add to revision queue with custom date
export const addToRevisionQueueWithCustomDate = async (userId, topic, originalDate, revisionDate, subject = '', sourceTopicId = '') => {
  try {
    const revisionRef = doc(collection(db, 'revisionQueue'));
    
    await setDoc(revisionRef, {
      userId,
      topic,
      subject,
      originalDate,
      revisionDate, // Custom date from user
      status: 'pending',
      sourceTopicId, // Link to learnt topic
      createdAt: serverTimestamp()
    });
    
    return { success: true, revisionId: revisionRef.id };
  } catch (error) {
    console.error('Error adding to revision queue:', error);
    return { success: false, error };
  }
};

// ==================== MCQ STATS OPERATIONS ====================

export const addMCQStats = async (userId, date, subject, totalQuestions, correctAnswers, timeTaken = null) => {
  try {
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const mcqRef = doc(collection(db, 'mcqStats'));
    
    await setDoc(mcqRef, {
      userId,
      date,
      subject,
      totalQuestions,
      correctAnswers,
      score,
      timeTaken,
      createdAt: serverTimestamp()
    });
    
    return { success: true, mcqId: mcqRef.id };
  } catch (error) {
    console.error('Error adding MCQ stats:', error);
    return { success: false, error };
  }
};

export const getMCQStatsByDate = async (userId, date) => {
  try {
    const q = query(
      collection(db, 'mcqStats'),
      where('userId', '==', userId),
      where('date', '==', date)
    );
    
    const querySnapshot = await getDocs(q);
    const stats = [];
    querySnapshot.forEach(doc => {
      stats.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: stats };
  } catch (error) {
    console.error('Error getting MCQ stats:', error);
    return { success: false, error };
  }
};

export const getMCQStatsBySubject = async (userId, subject) => {
  try {
    const q = query(
      collection(db, 'mcqStats'),
      where('userId', '==', userId),
      where('subject', '==', subject),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const stats = [];
    querySnapshot.forEach(doc => {
      stats.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: stats };
  } catch (error) {
    console.error('Error getting MCQ stats by subject:', error);
    return { success: false, error };
  }
};

export const getAllMCQStats = async (userId) => {
  try {
    const q = query(
      collection(db, 'mcqStats'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const stats = [];
    querySnapshot.forEach(doc => {
      stats.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: stats };
  } catch (error) {
    console.error('Error getting all MCQ stats:', error);
    return { success: false, error };
  }
};

export const deleteMCQStats = async (mcqId) => {
  try {
    await deleteDoc(doc(db, 'mcqStats', mcqId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting MCQ stats:', error);
    return { success: false, error };
  }
};

// ==================== DAILY MOTIVATION OPERATIONS ====================

export const getDailyMotivation = async (date) => {
  try {
    const motivationDoc = await getDoc(doc(db, 'dailyMotivation', date));
    
    if (motivationDoc.exists()) {
      return { success: true, data: motivationDoc.data() };
    }
    
    return { success: false, error: 'No motivation found for this date' };
  } catch (error) {
    console.error('Error getting daily motivation:', error);
    return { success: false, error };
  }
};

export const setDailyMotivation = async (date, motivationText) => {
  try {
    await setDoc(doc(db, 'dailyMotivation', date), {
      date,
      text: motivationText,
      displayedAt: serverTimestamp()
    });
    
    return { success: true };
  } catch (error) {
    console.error('Error setting daily motivation:', error);
    return { success: false, error };
  }
};

// ==================== LEARNT TOPICS OPERATIONS ====================

export const addLearntTopic = async (userId, topic, subject, learntDate, source = 'manual', sourceBlockId = '') => {
  try {
    const topicRef = doc(collection(db, 'learntTopics'));
    
    await setDoc(topicRef, {
      userId,
      topic,
      subject: subject || '',
      learntDate,
      source, // 'manual' or 'block_completion'
      sourceBlockId,
      revisionHistory: [],
      revisionCount: 0,
      createdAt: serverTimestamp()
    });
    
    return { success: true, topicId: topicRef.id };
  } catch (error) {
    console.error('Error adding learnt topic:', error);
    return { success: false, error };
  }
};

export const getAllLearntTopics = async (userId) => {
  try {
    const q = query(
      collection(db, 'learntTopics'),
      where('userId', '==', userId),
      orderBy('learntDate', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const topics = [];
    querySnapshot.forEach(doc => {
      topics.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: topics };
  } catch (error) {
    console.error('Error getting learnt topics:', error);
    return { success: false, error };
  }
};

export const getLearntTopicsBySubject = async (userId, subject) => {
  try {
    const q = query(
      collection(db, 'learntTopics'),
      where('userId', '==', userId),
      where('subject', '==', subject),
      orderBy('learntDate', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const topics = [];
    querySnapshot.forEach(doc => {
      topics.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: topics };
  } catch (error) {
    console.error('Error getting topics by subject:', error);
    return { success: false, error };
  }
};

export const updateTopicRevisionHistory = async (topicId, revisionDate, status = 'completed') => {
  try {
    const topicDoc = await getDoc(doc(db, 'learntTopics', topicId));
    
    if (!topicDoc.exists()) {
      return { success: false, error: 'Topic not found' };
    }
    
    const currentHistory = topicDoc.data().revisionHistory || [];
    const currentCount = topicDoc.data().revisionCount || 0;
    
    await updateDoc(doc(db, 'learntTopics', topicId), {
      revisionHistory: [
        ...currentHistory,
        {
          date: revisionDate,
          status,
          completedAt: new Date().toISOString()
        }
      ],
      revisionCount: currentCount + 1
    });
    
    return { success: true };
  } catch (error) {
    console.error('Error updating revision history:', error);
    return { success: false, error };
  }
};

export const getLearntTopicById = async (topicId) => {
  try {
    const topicDoc = await getDoc(doc(db, 'learntTopics', topicId));
    
    if (topicDoc.exists()) {
      return { success: true, data: { id: topicDoc.id, ...topicDoc.data() } };
    }
    
    return { success: false, error: 'Topic not found' };
  } catch (error) {
    console.error('Error getting topic by ID:', error);
    return { success: false, error };
  }
};

export const deleteLearntTopic = async (topicId) => {
  try {
    await deleteDoc(doc(db, 'learntTopics', topicId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting topic:', error);
    return { success: false, error };
  }
};