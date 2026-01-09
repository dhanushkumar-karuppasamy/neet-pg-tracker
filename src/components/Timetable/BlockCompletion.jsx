import React, { useState } from 'react';
import { SUBJECTS, BLOCK_TYPES } from '../../utils/constants';

const BlockCompletion = ({ block, onClose, onSubmit }) => {
  const [status, setStatus] = useState('completed');
  const [notes, setNotes] = useState('');
  const [topics, setTopics] = useState([{ topic: '', subject: '' }]);
  const [selectedBlockType, setSelectedBlockType] = useState('study'); // For study_mcq block
  const [loading, setLoading] = useState(false);

  const isStudyMcqBlock = block.type === BLOCK_TYPES.STUDY_MCQ;
  const isLeftoversBlock = block.type === BLOCK_TYPES.LEFTOVERS;

  // Add topic input field (for leftovers)
  const addTopicField = () => {
    setTopics([...topics, { topic: '', subject: '' }]);
  };

  // Remove topic field
  const removeTopicField = (index) => {
    if (topics.length > 1) {
      setTopics(topics.filter((_, i) => i !== index));
    }
  };

  // Update topic at index
  const updateTopic = (index, field, value) => {
    const updatedTopics = [...topics];
    updatedTopics[index][field] = value;
    setTopics(updatedTopics);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Filter out empty topics
    const validTopics = topics.filter(t => t.topic.trim() !== '');
    
    // Use scheduleId (full document ID) instead of block.id
    await onSubmit(block.scheduleId || block.id, status, notes, validTopics);
    
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 my-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Complete:  {block.blockName}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Block Type Selection (for study_mcq blocks) */}
          {isStudyMcqBlock && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What did you do in this block?  *
              </label>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedBlockType('study')}
                  className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                    selectedBlockType === 'study'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  📚 Study
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedBlockType('mcq')}
                  className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                    selectedBlockType === 'mcq'
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  ✍️ MCQ
                </button>
              </div>
            </div>
          )}

          {/* Status Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Completion Status
            </label>
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => setStatus('completed')}
                className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                  status === 'completed'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                ✅ Completed
              </button>
              <button
                type="button"
                onClick={() => setStatus('partial')}
                className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                  status === 'partial'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                ⏸️ Partial
              </button>
            </div>
          </div>

          {/* Topic Input(s) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                {isLeftoversBlock ? 'Topics Covered' : 'Topic/Concept Covered (for revision)'}
              </label>
              {isLeftoversBlock && (
                <button
                  type="button"
                  onClick={addTopicField}
                  className="text-sm text-primary hover:text-indigo-700 font-semibold"
                >
                  + Add Topic
                </button>
              )}
            </div>

            {topics.map((topicItem, index) => (
              <div key={index} className="mb-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start space-x-2 mb-2">
                  <input
                    type="text"
                    value={topicItem.topic}
                    onChange={(e) => updateTopic(index, 'topic', e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    placeholder="e.g., Cardiac Physiology"
                  />
                  {isLeftoversBlock && topics.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTopicField(index)}
                      className="text-red-500 hover:text-red-700 text-xl"
                    >
                      ×
                    </button>
                  )}
                </div>

                {topicItem.topic && (
                  <select
                    value={topicItem.subject}
                    onChange={(e) => updateTopic(index, 'subject', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                  >
                    <option value="">Select Subject (Optional)</option>
                    {SUBJECTS.filter(s => s !== 'All Subjects').map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>

          {/* Notes Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Any additional notes..."
            />
          </div>

          {/* Revision Info */}
          {topics.some(t => t.topic.trim() !== '') && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                📚 {topics.filter(t => t.topic.trim() !== '').length} topic(s) will be saved to your learnt topics list.
              </p>
            </div>
          )}

          {/* Submit Buttons */}
          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition disabled:opacity-50"
            >
              {loading ? 'Saving.. .' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlockCompletion;