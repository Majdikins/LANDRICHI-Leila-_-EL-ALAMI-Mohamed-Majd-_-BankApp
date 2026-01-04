import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Calendar, MapPin, IdCard, User, CheckCircle, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const CreateClient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    numeroIdentite: '',
    dateAnniversaire: '',
    adresseMail: '',
    adressePostale: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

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
      await api.post('/api/agent/clients', formData);
      setSuccess('Client créé avec succès! Les identifiants ont été envoyés par email.');
      setTimeout(() => {
        navigate('/agent/dashboard');
      }, 2500);
    } catch (err) {
      setError(err.response?.data || 'Erreur lors de la création du client');
    } finally {
      setLoading(false);
    }
  };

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
            <div className="col-lg-8">
              {/* Header */}
              <div className="mb-4">
                <button 
                  className="btn btn-link text-white text-decoration-none p-0 mb-3"
                  onClick={() => navigate('/agent/dashboard')}
                  style={{ opacity: 0.9 }}
                >
                  ← Retour au tableau de bord
                </button>
                <h1 className="display-6 fw-bold mb-2 d-flex align-items-center text-white">
                  <div className="page-icon me-3">
                    <UserPlus size={32} />
                  </div>
                  Nouveau client
                </h1>
                <p className="text-white" style={{ opacity: 0.9 }}>Créer un nouveau compte client avec génération automatique des identifiants</p>
              </div>

              {/* Alert Messages */}
              {success && (
                <div className="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
                  <CheckCircle size={20} className="me-2" style={{ verticalAlign: 'middle' }} />
                  <strong>Succès!</strong> {success}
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
                    {/* Personal Info Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <User size={20} className="me-2 text-primary" />
                        Informations personnelles
                      </h5>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label htmlFor="nom" className="form-label fw-semibold">
                            Nom <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            id="nom"
                            name="nom"
                            value={formData.nom}
                            onChange={handleChange}
                            required
                            placeholder="Nom de famille"
                          />
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="prenom" className="form-label fw-semibold">
                            Prénom <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            id="prenom"
                            name="prenom"
                            value={formData.prenom}
                            onChange={handleChange}
                            required
                            placeholder="Prénom"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Identity Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <IdCard size={20} className="me-2 text-primary" />
                        Identification
                      </h5>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label htmlFor="numeroIdentite" className="form-label fw-semibold">
                            Numéro d'identité <span className="text-danger">*</span>
                          </label>
                          <div className="input-group input-group-lg">
                            <span className="input-group-text">
                              <IdCard size={18} />
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              id="numeroIdentite"
                              name="numeroIdentite"
                              value={formData.numeroIdentite}
                              onChange={handleChange}
                              required
                              placeholder="CIN/Passeport"
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="dateAnniversaire" className="form-label fw-semibold">
                            Date d'anniversaire <span className="text-danger">*</span>
                          </label>
                          <div className="input-group input-group-lg">
                            <span className="input-group-text">
                              <Calendar size={18} />
                            </span>
                            <input
                              type="date"
                              className="form-control"
                              id="dateAnniversaire"
                              name="dateAnniversaire"
                              value={formData.dateAnniversaire}
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Contact Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <Mail size={20} className="me-2 text-primary" />
                        Coordonnées
                      </h5>
                      <div className="mb-3">
                        <label htmlFor="adresseMail" className="form-label fw-semibold">
                          Adresse email <span className="text-danger">*</span>
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <Mail size={18} />
                          </span>
                          <input
                            type="email"
                            className="form-control"
                            id="adresseMail"
                            name="adresseMail"
                            value={formData.adresseMail}
                            onChange={handleChange}
                            required
                            placeholder="exemple@email.com"
                          />
                        </div>
                        <small className="form-text text-muted">
                          Les identifiants seront envoyés à cette adresse
                        </small>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="adressePostale" className="form-label fw-semibold">
                          Adresse postale <span className="text-danger">*</span>
                        </label>
                        <div className="input-group">
                          <span className="input-group-text align-items-start pt-3">
                            <MapPin size={18} />
                          </span>
                          <textarea
                            className="form-control"
                            id="adressePostale"
                            name="adressePostale"
                            rows="3"
                            value={formData.adressePostale}
                            onChange={handleChange}
                            required
                            placeholder="Numéro, rue, ville, code postal"
                          ></textarea>
                        </div>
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
                            Création en cours...
                          </>
                        ) : (
                          <>
                            <UserPlus size={20} className="me-2" />
                            Créer le client
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-lg"
                        onClick={() => navigate('/agent/dashboard')}
                        disabled={loading}
                      >
                        Annuler
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Info Card */}
              <div className="alert alert-info border-0 shadow-sm mt-4">
                <h6 className="alert-heading fw-bold mb-2">
                  <CheckCircle size={18} className="me-2" />
                  Informations importantes
                </h6>
                <ul className="mb-0 small">
                  <li>Les identifiants de connexion seront générés automatiquement</li>
                  <li>Un email de confirmation sera envoyé au client</li>
                  <li>Le client pourra modifier son mot de passe après la première connexion</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateClient;
