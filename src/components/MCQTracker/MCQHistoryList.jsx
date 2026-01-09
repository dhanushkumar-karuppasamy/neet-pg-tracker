import React, { useState, useEffect } from 'react';
import { useMCQ } from '../../hooks/useMCQ';
import { deleteMCQStats } from '../../services/firestoreService';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { AppContext } from '../../context/AppContext';

const MCQHistoryList = () => {
  const { currentUser } = useContext(AuthContext);
  const { refreshData } = useContext(AppContext);
  const { getAllMCQSessions } = useMCQ();
  const [sessions, setSessions] = useState([]);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = () => {
    const allSessions = getAllMCQSessions();
    // Sort by date, most recent first
    const sorted = allSessions.sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    });
    setSessions(sorted.slice(0, 20)); // Show last 20 sessions
  };

  const handleDelete = async (sessionId) => {
    if (!window.confirm('Are you sure you want to delete this MCQ session?')) {
      return;
    }

    setDeleting(sessionId);
    const result = await deleteMCQStats(sessionId);
    
    if (result.success) {
      refreshData();
      loadSessions();
    } else {
      alert('Failed to delete session');
    }
    
    setDeleting(null);
  };

  if (sessions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center">
        <span className="text-5xl mb-3 block">📝</span>
        <p className="text-gray-600">No MCQ sessions recorded yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Sessions</h3>
      
      <div className="space-y-3">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="border-2 border-gray-200 rounded-lg p-4 hover:border-primary transition"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">
                    {session.score >= 80 ? '🌟' : session.score >= 60 ? '👍' : '📚'}
                  </span>
                  <div>
                    <h4 className="font-bold text-gray-800">{session.subject}</h4>
                    <p className="text-sm text-gray-600">
                      {new Date(session.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600">Questions</p>
                    <p className="font-bold text-gray-800">{session.totalQuestions}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Correct</p>
                    <p className="font-bold text-green-600">{session.correctAnswers}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Score</p>
                    <p className={`font-bold ${
                      session.score >= 80 ? 'text-green-600' :
                      session.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {session.score}%
                    </p>
                  </div>
                </div>
                
                {session.timeTaken && (
                  <p className="text-xs text-gray-500 mt-2">
                    ⏱ Time: {session.timeTaken} min
                  </p>
                )}
              </div>

              <button
                onClick={() => handleDelete(session.id)}
                disabled={deleting === session.id}
                className="ml-4 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition duration-200 disabled:opacity-50 text-sm"
              >
                {deleting === session.id ? '...' : '🗑'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {sessions.length >= 20 && (
        <p className="text-sm text-gray-500 text-center mt-4">
          Showing last 20 sessions
        </p>
      )}
    </div>
  );
};

export default MCQHistoryList;
