import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { useAuth } from './hooks/useAuth';
import PomodoroFloatingButton from './components/Pomodoro/PomodoroFloatingButton';

// Pages
import Login from './pages/Login';
import Home from './pages/Home';
import TimetablePage from './pages/TimetablePage';
import MCQPage from './pages/MCQPage';
import RevisionPage from './pages/RevisionPage';
import LearntTopicsPage from './pages/LearntTopicsPage';
import AnalyticsPage from './pages/AnalyticsPage';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }
  
  return currentUser ? (
    <>
      {children}
      <PomodoroFloatingButton /> {/* ADD THIS - Available on all protected pages */}
    </>
  ) : (
    <Navigate to="/login" />
  );
};

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/timetable" 
          element={
            <ProtectedRoute>
              <TimetablePage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/mcq" 
          element={
            <ProtectedRoute>
              <MCQPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/revision" 
          element={
            <ProtectedRoute>
              <RevisionPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/learnt-topics" 
          element={
            <ProtectedRoute>
              <LearntTopicsPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/analytics" 
          element={
            <ProtectedRoute>
              <AnalyticsPage />
            </ProtectedRoute>
          } 
        />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;