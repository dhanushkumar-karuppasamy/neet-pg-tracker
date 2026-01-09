import React, { useState } from 'react';
import { SUBJECTS } from '../../utils/constants';
import { useMCQ } from '../../hooks/useMCQ';

const MCQForm = () => {
  const [subject, setSubject] = useState('');
  const [totalQuestions, setTotalQuestions] = useState('');
  const [correctAnswers, setCorrectAnswers] = useState('');
  const [timeTaken, setTimeTaken] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { submitMCQStats, submitting } = useMCQ();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!subject || !totalQuestions || !correctAnswers) {
      alert('Please fill in all required fields');
      return;
    }

    const total = parseInt(totalQuestions);
    const correct = parseInt(correctAnswers);

    if (correct > total) {
      alert('Correct answers cannot exceed total questions');
      return;
    }

    const result = await submitMCQStats(
      subject,
      total,
      correct,
      timeTaken ?  parseInt(timeTaken) : null
    );

    if (result.success) {
      // Reset form
      setSubject('');
      setTotalQuestions('');
      setCorrectAnswers('');
      setTimeTaken('');
      
      // Show success message
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } else {
      alert('Failed to save MCQ stats');
    }
  };

  const calculateScore = () => {
    if (totalQuestions && correctAnswers) {
      const score = (parseInt(correctAnswers) / parseInt(totalQuestions)) * 100;
      return score.toFixed(1);
    }
    return 0;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="mr-2">✍️</span>
        Add MCQ Session
      </h3>

      {showSuccess && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
          ✅ MCQ stats saved successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Subject Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subject *
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus: border-transparent"
          >
            <option value="">Select Subject</option>
            {SUBJECTS.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        {/* Total Questions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Total Questions *
          </label>
          <input
            type="number"
            value={totalQuestions}
            onChange={(e) => setTotalQuestions(e.target.value)}
            required
            min="1"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus: ring-2 focus:ring-primary focus:border-transparent"
            placeholder="e.g., 50"
          />
        </div>

        {/* Correct Answers */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Correct Answers *
          </label>
          <input
            type="number"
            value={correctAnswers}
            onChange={(e) => setCorrectAnswers(e.target.value)}
            required
            min="0"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="e.g., 42"
          />
        </div>

        {/* Time Taken (Optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Time Taken (minutes) - Optional
          </label>
          <input
            type="number"
            value={timeTaken}
            onChange={(e) => setTimeTaken(e.target.value)}
            min="1"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="e.g., 60"
          />
        </div>

        {/* Score Preview */}
        {totalQuestions && correctAnswers && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">Calculated Score:</span>{' '}
              <span className="text-2xl font-bold text-blue-600">
                {calculateScore()}%
              </span>
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-primary hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ?  'Saving...' : 'Save MCQ Stats'}
        </button>
      </form>
    </div>
  );
};

export default MCQForm;