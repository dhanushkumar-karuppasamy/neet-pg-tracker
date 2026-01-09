import React, { useState } from 'react';
import { SUBJECTS } from '../../utils/constants';
import { useRevision } from '../../hooks/useRevision';

const TopicNotes = () => {
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { addNewRevision, updating } = useRevision();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!topic.trim()) {
      alert('Please enter a topic');
      return;
    }

    const result = await addNewRevision(topic, subject);
    
    if (result.success) {
      setTopic('');
      setSubject('');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } else {
      alert('Failed to add revision');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="mr-2">➕</span>
        Add Topic for Revision
      </h3>

      {showSuccess && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
          ✅ Topic added to revision queue (due in 4 days)
        </div>
      )}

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
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="e.g., Renal Physiology - Glomerular Filtration"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subject (Optional)
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus: ring-primary focus:border-transparent"
          >
            <option value="">Select Subject</option>
            {SUBJECTS.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={updating}
          className="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50"
        >
          {updating ? 'Adding...' : 'Add to Revision Queue'}
        </button>
      </form>

      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-sm text-blue-800">
          💡 <strong>Tip:</strong> This topic will appear in your revision queue 4 days from today. 
        </p>
      </div>
    </div>
  );
};

export default TopicNotes;