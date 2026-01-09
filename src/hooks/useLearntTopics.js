import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  getAllLearntTopics, 
  getLearntTopicsBySubject,
  addLearntTopic,
  updateTopicRevisionHistory,
  deleteLearntTopic,
  getLearntTopicById
} from '../services/firestoreService';

export const useLearntTopics = () => {
  const { currentUser } = useContext(AuthContext);
  const [topics, setTopics] = useState([]);
  const [filteredTopics, setFilteredTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Load all topics
  const loadTopics = async () => {
    if (!currentUser) {
      console.log('No current user, skipping load');
      return;
    }
    
    console.log('Loading learnt topics for user:', currentUser.uid);
    setLoading(true);
    
    const result = await getAllLearntTopics(currentUser.uid);
    console.log('Load topics result:', result);
    
    if (result.success) {
      console.log('Topics loaded:', result.data. length);
      setTopics(result.data);
      setFilteredTopics(result.data);
    } else {
      console.error('Failed to load topics:', result.error);
    }
    
    setLoading(false);
  };

  // Filter topics by subject
  const filterBySubject = async (subject) => {
    setSelectedSubject(subject);
    
    if (!subject || subject === '') {
      setFilteredTopics(topics);
      return;
    }
    
    const filtered = topics.filter(topic => topic.subject === subject);
    setFilteredTopics(filtered);
  };

  // Search topics
  const searchTopics = (query) => {
    setSearchQuery(query);
    
    if (!query || query. trim() === '') {
      if (selectedSubject) {
        filterBySubject(selectedSubject);
      } else {
        setFilteredTopics(topics);
      }
      return;
    }
    
    const lowerQuery = query.toLowerCase();
    let baseTopics = selectedSubject 
      ? topics.filter(t => t.subject === selectedSubject)
      : topics;
    
    const filtered = baseTopics.filter(topic =>
      topic.topic.toLowerCase().includes(lowerQuery) ||
      (topic.subject && topic.subject.toLowerCase().includes(lowerQuery))
    );
    
    setFilteredTopics(filtered);
  };

  // Add manual topic
  const addManualTopic = async (topic, subject, learntDate) => {
    if (!currentUser) return { success: false, error: 'Not authenticated' };
    
    const result = await addLearntTopic(
      currentUser.uid,
      topic,
      subject,
      learntDate,
      'manual'
    );
    
    if (result.success) {
      await loadTopics(); // Reload topics
    }
    
    return result;
  };

  // Update revision history
  const markTopicRevised = async (topicId, revisionDate) => {
    const result = await updateTopicRevisionHistory(topicId, revisionDate);
    
    if (result.success) {
      await loadTopics(); // Reload topics
    }
    
    return result;
  };

  // Delete topic
  const removeTopic = async (topicId) => {
    const result = await deleteLearntTopic(topicId);
    
    if (result.success) {
      await loadTopics(); // Reload topics
    }
    
    return result;
  };

  // Get topic details
  const getTopicDetails = async (topicId) => {
    return await getLearntTopicById(topicId);
  };

  // Group topics by subject
  const getTopicsBySubject = () => {
    const grouped = {};
    
    filteredTopics.forEach(topic => {
      const subject = topic.subject || 'Uncategorized';
      if (! grouped[subject]) {
        grouped[subject] = [];
      }
      grouped[subject].push(topic);
    });
    
    return grouped;
  };

  // Load topics on mount and when currentUser changes
  useEffect(() => {
    console.log('useLearntTopics useEffect triggered');
    loadTopics();
  }, [currentUser]);

  return {
    topics,
    filteredTopics,
    loading,
    selectedSubject,
    searchQuery,
    loadTopics,
    filterBySubject,
    searchTopics,
    addManualTopic,
    markTopicRevised,
    removeTopic,
    getTopicDetails,
    getTopicsBySubject
  };
};