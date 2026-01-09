import React, { useState } from 'react';
import { SUBJECTS } from '../../utils/constants';
import { useLearntTopics } from '../../hooks/useLearntTopics';

const AddTopicForm = ({ onSuccess }) => {
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('');
  const [learntDate, setLearntDate] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const { addManualTopic } = useLearntTopics();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!topic. trim() || !learntDate) {
      alert('Please fill in topic and date');
      return;
    }

    setSubmitting(true);
    const result = await addManualTopic(topic, subject, learntDate);
    setSubmitting(false);
    
    if (result.success) {
      setTopic('');
      setSubject('');
      setLearntDate('');
      setShowForm(false);
      if (onSuccess) onSuccess();
    } else {
      alert('Failed to add topic');
    }
  };

  if (! showForm) {
    return (
      <div className="text-center py-8">
        <button
          onClick={() => setShowForm(true)}
          className="bg-primary hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 inline-flex items-center space-x-2"
        >
          <span className="text-xl">➕</span>
          <span>Add Learnt Concept</span>
        </button>
        <p className="text-sm text-gray-600 mt-2">
          Add topics you learnt before creating this app
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">
          Add Learnt Concept
        </h3>
        <button
          onClick={() => setShowForm(false)}
          className="text-gray-500 hover:text-gray-700 text-2xl"
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Topic/Concept *
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus: border-transparent"
            placeholder="e.g., Respiratory System - Gas Exchange"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subject
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus: ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select Subject (Optional)</option>
            {SUBJECTS.filter(s => s !== 'All Subjects').map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date Learnt *
          </label>
          <input
            type="date"
            value={learntDate}
            onChange={(e) => setLearntDate(e.target. value)}
            required
            max={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus: ring-primary focus:border-transparent"
          />
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            💡 This topic will be added to your learnt topics library.  You can schedule revisions from the topic detail view.
          </p>
        </div>

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-primary hover: bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition disabled:opacity-50"
          >
            {submitting ? 'Adding...' : 'Add Topic'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTopicForm;