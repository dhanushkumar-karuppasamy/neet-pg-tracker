import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { getDashboardStats } from '../../services/dataService';
import DashboardCard from './DashboardCard';
import { useNavigate } from 'react-router-dom';
import { getTodayPomodoroCount } from '../../services/pomodoroService';

const StatsOverview = () => {
  const { currentUser } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadStats = async () => {
      if (currentUser) {
        const data = await getDashboardStats(currentUser.uid);
        const pomodoroCount = await getTodayPomodoroCount(currentUser.uid);
        setStats({ ...data, pomodoroSessions: pomodoroCount });
        setLoading(false);
      }
    };

    loadStats();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-gray-200 animate-pulse rounded-xl h-40"></div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      <DashboardCard
        icon="📅"
        title="Today's Progress"
        value={`${stats.todayProgress}%`}
        subtitle={`${stats.completedBlocks}/${stats.totalBlocks} blocks done`}
        color="blue"
        onClick={() => navigate('/timetable')}
      />

      <DashboardCard
        icon="⏱️"
        title="Study Hours"
        value={stats.studyHours}
        subtitle="Hours today"
        color="green"
        onClick={() => navigate('/timetable')}
      />

      <DashboardCard
        icon="✍️"
        title="MCQ Average"
        value={`${stats.averageMCQScore}%`}
        subtitle="Overall score"
        color="purple"
        onClick={() => navigate('/mcq')}
      />

      <DashboardCard
        icon="📚"
        title="Revisions Due"
        value={stats.pendingRevisions}
        subtitle="Topics to revise"
        color="orange"
        onClick={() => navigate('/revision')}
      />

      <DashboardCard
        icon="⏱️"
        title="Pomodoro Sessions"
        value={stats.pomodoroSessions || 0}
        subtitle="Focus sessions today"
        color="red"
        onClick={() => navigate('/pomodoro')}
      />

      <DashboardCard
        icon="🎯"
        title="Weekly Goal"
        value="85%"
        subtitle="On track!"
        color="indigo"
        onClick={() => navigate('/analytics')}
      />
    </div>
  );
};

export default StatsOverview;