import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AgentDashboard from './pages/AgentDashboard';
import ClientDashboard from './pages/ClientDashboard';
import ClientTransfer from './pages/ClientTransfer';
import CreateClient from './pages/CreateClient';
import CreateAccount from './pages/CreateAccount';
import ChangePassword from './pages/ChangePassword';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/agent/dashboard"
            element={
              <PrivateRoute role="AGENT_GUICHET">
                <AgentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/agent/create-client"
            element={
              <PrivateRoute role="AGENT_GUICHET">
                <CreateClient />
              </PrivateRoute>
            }
          />
          <Route
            path="/agent/create-account"
            element={
              <PrivateRoute role="AGENT_GUICHET">
                <CreateAccount />
              </PrivateRoute>
            }
          />
          <Route
            path="/client/dashboard"
            element={
              <PrivateRoute role="CLIENT">
                <ClientDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/client/transfer"
            element={
              <PrivateRoute role="CLIENT">
                <ClientTransfer />
              </PrivateRoute>
            }
          />
          <Route
            path="/change-password"
            element={
              <PrivateRoute>
                <ChangePassword />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

