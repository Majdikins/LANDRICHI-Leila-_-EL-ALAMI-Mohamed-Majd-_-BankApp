import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, IdCard, DollarSign, CheckCircle, AlertCircle, Info } from 'lucide-react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const CreateAccount = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    rib: '',
    clientNumeroIdentite: '',
    solde: '0'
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
      await api.post('/api/agent/bank-accounts', {
        ...formData,
        solde: parseFloat(formData.solde) || 0
      });
      setSuccess('Compte bancaire créé avec succès!');
      setTimeout(() => {
        navigate('/agent/dashboard');
      }, 2500);
    } catch (err) {
      setError(err.response?.data || 'Erreur lors de la création du compte');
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
            <div className="col-lg-7">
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
                    <CreditCard size={32} />
                  </div>
                  Nouveau compte bancaire
                </h1>
                <p className="text-white" style={{ opacity: 0.9 }}>Créer un compte bancaire pour un client existant</p>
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
                    {/* RIB Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <CreditCard size={20} className="me-2 text-primary" />
                        Informations du compte
                      </h5>
                      <div className="mb-4">
                        <label htmlFor="rib" className="form-label fw-semibold">
                          RIB (Relevé d'Identité Bancaire) <span className="text-danger">*</span>
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <CreditCard size={18} />
                          </span>
                          <input
                            type="text"
                            className="form-control font-monospace"
                            id="rib"
                            name="rib"
                            value={formData.rib}
                            onChange={handleChange}
                            required
                            maxLength="24"
                            minLength="24"
                            pattern="[0-9]{24}"
                            placeholder="24 chiffres (ex: 123456789012345678901234)"
                          />
                        </div>
                        <small className="form-text text-muted d-flex align-items-center mt-2">
                          <Info size={14} className="me-1" />
                          Le RIB doit contenir exactement 24 chiffres
                        </small>
                      </div>
                    </div>

                    {/* Client Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <IdCard size={20} className="me-2 text-primary" />
                        Identification du client
                      </h5>
                      <div className="mb-4">
                        <label htmlFor="clientNumeroIdentite" className="form-label fw-semibold">
                          Numéro d'identité du client <span className="text-danger">*</span>
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <IdCard size={18} />
                          </span>
                          <input
                            type="text"
                            className="form-control"
                            id="clientNumeroIdentite"
                            name="clientNumeroIdentite"
                            value={formData.clientNumeroIdentite}
                            onChange={handleChange}
                            required
                            placeholder="CIN ou Passeport du client"
                          />
                        </div>
                        <small className="form-text text-muted">
                          Le client doit déjà exister dans le système
                        </small>
                      </div>
                    </div>

                    {/* Balance Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <DollarSign size={20} className="me-2 text-primary" />
                        Solde initial
                      </h5>
                      <div className="mb-4">
                        <label htmlFor="solde" className="form-label fw-semibold">
                          Solde initial (MAD)
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <DollarSign size={18} />
                          </span>
                          <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            id="solde"
                            name="solde"
                            value={formData.solde}
                            onChange={handleChange}
                            min="0"
                            placeholder="0.00"
                          />
                          <span className="input-group-text">MAD</span>
                        </div>
                        <small className="form-text text-muted">
                          Le compte peut être créé avec un solde de 0 MAD
                        </small>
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
                            <CreditCard size={20} className="me-2" />
                            Créer le compte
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

              {/* Info Cards */}
              <div className="row g-3 mt-4">
                <div className="col-md-6">
                  <div className="alert alert-success border-0 shadow-sm mb-0">
                    <h6 className="alert-heading fw-bold mb-2">
                      <CheckCircle size={18} className="me-2" />
                      Statut du compte
                    </h6>
                    <p className="mb-0 small">
                      Le compte sera créé avec le statut <strong>"Ouvert"</strong> et sera immédiatement actif.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="alert alert-info border-0 shadow-sm mb-0">
                    <h6 className="alert-heading fw-bold mb-2">
                      <Info size={18} className="me-2" />
                      Validation
                    </h6>
                    <p className="mb-0 small">
                      Le système vérifie que le RIB est unique et que le client existe.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateAccount;
