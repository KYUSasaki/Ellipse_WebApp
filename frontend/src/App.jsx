import React from 'react';
import { useAuth } from './context/AuthContext.jsx';
import Home from './pages/Home.jsx';
import LoginScreen from './pages/LoginScreen.jsx';
import DashboardScreen from './pages/DashboardScreen.jsx';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-t-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  
  return <Home />;
  //return user ? <DashboardScreen /> : <LoginScreen />;
}

export default App;