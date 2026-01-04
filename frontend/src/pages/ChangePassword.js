import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Key, Shield, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const ChangePassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await api.post('/api/auth/change-password', formData);
      setSuccess('Mot de passe modifié avec succès!');
      setFormData({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setError(err.response?.data || 'Erreur lors du changement de mot de passe');
    } finally {
      setLoading(false);
    }
  };

  const passwordStrength = (password) => {
    if (!password) return { level: 0, label: '', color: '' };
    if (password.length < 6) return { level: 1, label: 'Faible', color: 'danger' };
    if (password.length < 10) return { level: 2, label: 'Moyen', color: 'warning' };
    if (password.length >= 10 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return { level: 3, label: 'Fort', color: 'success' };
    }
    return { level: 2, label: 'Moyen', color: 'warning' };
  };

  const strength = passwordStrength(formData.newPassword);

  return (
    <>
      <Navbar />
      <div className="form-page-wrapper" style={{
        backgroundImage: `linear-gradient(rgba(53, 50, 95, 0.3), rgba(0, 0, 0, 0.3)), url(${process.env.PUBLIC_URL}/wallpaper2.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="container py-4">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              {/* Header */}
              <div className="mb-4">
                <button 
                  className="btn btn-link text-white text-decoration-none p-0 mb-3"
                  onClick={() => navigate(-1)}
                  style={{ opacity: 0.9 }}
                >
                  ← Retour
                </button>
                <h1 className="display-6 fw-bold mb-2 d-flex align-items-center text-white">
                  <div className="page-icon me-3">
                    <Lock size={32} />
                  </div>
                  Changer le mot de passe
                </h1>
                <p className="text-white" style={{ opacity: 0.9 }}>Sécurisez votre compte avec un nouveau mot de passe</p>
              </div>

              {/* Alert Messages */}
              {success && (
                <div className="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
                  <CheckCircle size={20} className="me-2" style={{ verticalAlign: 'middle' }} />
                  <strong>Succès!</strong> {success}
                  <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
                </div>
              )}
              {error && (
                <div className="alert alert-danger alert-dismissible fade show shadow-sm" role="alert">
                  <AlertCircle size={20} className="me-2" style={{ verticalAlign: 'middle' }} />
                  <strong>Erreur:</strong> {error}
                  <button type="button" className="btn-close" onClick={() => setError('')}></button>
                </div>
              )}

              {/* Form Card */}
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4 p-lg-5">
                  <form onSubmit={handleSubmit}>
                    {/* Current Password */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <Key size={20} className="me-2 text-primary" />
                        Mot de passe actuel
                      </h5>
                      <div className="mb-4">
                        <label htmlFor="currentPassword" className="form-label fw-semibold">
                          Mot de passe actuel <span className="text-danger">*</span>
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <Key size={18} />
                          </span>
                          <input
                            type={showCurrentPassword ? "text" : "password"}
                            className="form-control"
                            id="currentPassword"
                            name="currentPassword"
                            value={formData.currentPassword}
                            onChange={handleChange}
                            required
                            placeholder="Entrez votre mot de passe actuel"
                          />
                          <button
                            className="btn btn-outline-secondary"
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          >
                            {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* New Password */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <Shield size={20} className="me-2 text-primary" />
                        Nouveau mot de passe
                      </h5>
                      <div className="mb-3">
                        <label htmlFor="newPassword" className="form-label fw-semibold">
                          Nouveau mot de passe <span className="text-danger">*</span>
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <Lock size={18} />
                          </span>
                          <input
                            type={showNewPassword ? "text" : "password"}
                            className="form-control"
                            id="newPassword"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            required
                            placeholder="Entrez un nouveau mot de passe"
                          />
                          <button
                            className="btn btn-outline-secondary"
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                        
                        {/* Password Strength Indicator */}
                        {formData.newPassword && (
                          <div className="mt-3">
                            <div className="d-flex justify-content-between mb-2">
                              <small className="text-muted">Force du mot de passe:</small>
                              <small className={`text-${strength.color} fw-semibold`}>{strength.label}</small>
                            </div>
                            <div className="progress" style={{ height: '8px' }}>
                              <div 
                                className={`progress-bar bg-${strength.color}`} 
                                style={{ width: `${(strength.level / 3) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="d-flex gap-3 mt-4 pt-3 border-top">
                      <button 
                        type="submit" 
                        className="btn btn-gradient-primary btn-lg flex-grow-1"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Modification...
                          </>
                        ) : (
                          <>
                            <Shield size={20} className="me-2" />
                            Changer le mot de passe
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-lg"
                        onClick={() => navigate(-1)}
                        disabled={loading}
                      >
                        Annuler
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Security Tips */}
              <div className="card border-0 shadow-sm mt-4">
                <div className="card-body p-4">
                  <h6 className="fw-bold mb-3 d-flex align-items-center">
                    <Shield size={18} className="me-2 text-success" />
                    Conseils de sécurité
                  </h6>
                  <ul className="small text-muted mb-0 ps-3">
                    <li className="mb-2">Utilisez au moins 10 caractères</li>
                    <li className="mb-2">Combinez majuscules, minuscules et chiffres</li>
                    <li className="mb-2">Évitez les informations personnelles</li>
                    <li className="mb-2">Ne réutilisez pas d'anciens mots de passe</li>
                    <li>Changez votre mot de passe régulièrement</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChangePassword;
