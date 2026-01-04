import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, User, Lock, LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const result = await login(username, password);
    
    if (result.success) {
      const role = localStorage.getItem('role');
      if (role === 'AGENT_GUICHET') {
        navigate('/agent/dashboard');
      } else {
        navigate('/client/dashboard');
      }
    } else {
      setError(result.message || 'Login ou mot de passe erronés');
    }
    setLoading(false);
  };

  return (
    <div className="login-wrapper">
      <div className="login-background"></div>
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-lg-5 col-md-7">
            {/* Login Card */}
            <div className="login-card card border-0 shadow-lg">
              <div className="card-body p-5">
                {/* Logo & Title */}
                <div className="text-center mb-5">
                  <div className="login-logo mb-3">
                    <Landmark size={48} />
                  </div>
                  <h1 className="fw-bold mb-2">Majd & Leila Bank</h1>
                  <p className="text-muted">Bienvenue sur votre espace bancaire</p>
                </div>

                {/* Error Alert */}
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <AlertCircle size={18} className="me-2" style={{ verticalAlign: 'middle' }} />
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                  </div>
                )}

                {/* Login Form */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="username" className="form-label fw-semibold">
                      Nom d'utilisateur
                    </label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0">
                        <User size={20} className="text-muted" />
                      </span>
                      <input
                        type="text"
                        className="form-control border-start-0 ps-0"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        placeholder="Votre nom d'utilisateur"
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-semibold">
                      Mot de passe
                    </label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0">
                        <Lock size={20} className="text-muted" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control border-start-0 ps-0"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Votre mot de passe"
                      />
                      <button
                        type="button"
                        className="input-group-text bg-light border-start-0"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ cursor: 'pointer', border: 'none' }}
                      >
                        {showPassword ? (
                          <EyeOff size={20} className="text-muted" />
                        ) : (
                          <Eye size={20} className="text-muted" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-gradient-primary btn-lg w-100 mb-3"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Connexion...
                      </>
                    ) : (
                      <>
                        <LogIn size={20} className="me-2" />
                        Se connecter
                      </>
                    )}
                  </button>
                </form>

                {/* Demo Accounts */}
                <div className="demo-accounts mt-4 pt-4 border-top">
                  <p className="text-center text-muted small mb-3 fw-semibold">Comptes de démonstration</p>
                  <div className="row g-2">
                    <div className="col-6">
                      <button 
                        className="btn btn-outline-secondary btn-sm w-100"
                        type="button"
                        onClick={() => {
                          setUsername('agent');
                          setPassword('agent123');
                        }}
                      >
                        <small>Agent</small>
                      </button>
                    </div>
                    <div className="col-6">
                      <button 
                        className="btn btn-outline-secondary btn-sm w-100"
                        type="button"
                        onClick={() => {
                          setUsername('client1');
                          setPassword('client123');
                        }}
                      >
                        <small>Client</small>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-4">
              <p className="text-muted small">
                © 2024 Majd & Leila Bank. Tous droits réservés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
