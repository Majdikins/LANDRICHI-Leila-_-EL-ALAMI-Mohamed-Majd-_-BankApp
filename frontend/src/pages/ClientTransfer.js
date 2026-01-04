import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, CreditCard, DollarSign, MessageSquare, CheckCircle, AlertCircle, Info, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const ClientTransfer = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    rib: '',
    montant: '',
    ribDestinataire: '',
    motif: ''
  });
  const [bankAccounts, setBankAccounts] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get('/api/client/dashboard');
      if (response.data.bankAccounts && response.data.bankAccounts.length > 0) {
        setBankAccounts(response.data.bankAccounts);
        setFormData(prev => ({
          ...prev,
          rib: response.data.rib
        }));
      }
    } catch (err) {
      setError('Erreur lors du chargement des comptes');
    }
  };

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
      await api.post('/api/client/transfer', {
        ...formData,
        montant: parseFloat(formData.montant)
      });
      setSuccess('Virement effectué avec succès!');
      setTimeout(() => {
        navigate('/client/dashboard');
      }, 2500);
    } catch (err) {
      setError(err.response?.data || 'Erreur lors du virement');
    } finally {
      setLoading(false);
    }
  };

  const selectedAccount = bankAccounts.find(acc => acc.rib === formData.rib);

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
                  onClick={() => navigate('/client/dashboard')}
                  style={{ opacity: 0.9 }}
                >
                  ← Retour au tableau de bord
                </button>
                <h1 className="display-6 fw-bold mb-2 d-flex align-items-center text-white">
                  <div className="page-icon me-3">
                    <Send size={32} />
                  </div>
                  Nouveau virement
                </h1>
                <p className="text-white" style={{ opacity: 0.9 }}>Transférer de l'argent vers un autre compte</p>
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

              {/* Balance Info Card */}
              {selectedAccount && (
                <div className="balance-info-card card border-0 shadow-sm mb-4">
                  <div className="card-body p-4">
                    <div className="row align-items-center">
                      <div className="col-md-8">
                        <small className="text-muted d-block mb-1">Solde disponible</small>
                        <h3 className="fw-bold mb-0">{selectedAccount.solde.toLocaleString()} MAD</h3>
                      </div>
                      <div className="col-md-4 text-md-end mt-3 mt-md-0">
                        <div className="balance-badge">
                          <CreditCard size={24} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Card */}
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4 p-lg-5">
                  <form onSubmit={handleSubmit}>
                    {/* Source Account Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <CreditCard size={20} className="me-2 text-primary" />
                        Compte source
                      </h5>
                      <div className="mb-4">
                        <label htmlFor="rib" className="form-label fw-semibold">
                          Compte à débiter <span className="text-danger">*</span>
                        </label>
                        {bankAccounts.length > 1 ? (
                          <select
                            className="form-select form-select-lg"
                            id="rib"
                            name="rib"
                            value={formData.rib}
                            onChange={handleChange}
                            required
                          >
                            {bankAccounts.map((account) => (
                              <option key={account.rib} value={account.rib}>
                                {account.rib} - {account.solde.toLocaleString()} MAD
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="text"
                            className="form-control form-control-lg font-monospace"
                            id="rib"
                            name="rib"
                            value={formData.rib}
                            readOnly
                            style={{ backgroundColor: '#f8f9fa' }}
                          />
                        )}
                      </div>
                    </div>

                    {/* Transfer Details Section */}
                    <div className="form-section mb-4">
                      <h5 className="fw-bold mb-3 pb-2 border-bottom">
                        <Send size={20} className="me-2 text-primary" />
                        Détails du virement
                      </h5>
                      
                      <div className="mb-4">
                        <label htmlFor="montant" className="form-label fw-semibold">
                          Montant <span className="text-danger">*</span>
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <DollarSign size={18} />
                          </span>
                          <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            id="montant"
                            name="montant"
                            value={formData.montant}
                            onChange={handleChange}
                            required
                            min="0.01"
                            placeholder="0.00"
                          />
                          <span className="input-group-text">MAD</span>
                        </div>
                        {formData.montant && selectedAccount && parseFloat(formData.montant) > selectedAccount.solde && (
                          <small className="text-danger d-flex align-items-center mt-2">
                            <AlertCircle size={14} className="me-1" />
                            Solde insuffisant
                          </small>
                        )}
                      </div>

                      <div className="mb-4">
                        <label htmlFor="ribDestinataire" className="form-label fw-semibold">
                          RIB destinataire <span className="text-danger">*</span>
                        </label>
                        <div className="input-group input-group-lg">
                          <span className="input-group-text">
                            <CreditCard size={18} />
                          </span>
                          <input
                            type="text"
                            className="form-control font-monospace"
                            id="ribDestinataire"
                            name="ribDestinataire"
                            value={formData.ribDestinataire}
                            onChange={handleChange}
                            required
                            maxLength="24"
                            minLength="24"
                            placeholder="24 chiffres"
                          />
                        </div>
                        <small className="form-text text-muted d-flex align-items-center mt-2">
                          <Info size={14} className="me-1" />
                          RIB du compte bénéficiaire (24 chiffres)
                        </small>
                      </div>

                      <div className="mb-4">
                        <label htmlFor="motif" className="form-label fw-semibold">
                          Motif <span className="text-muted">(optionnel)</span>
                        </label>
                        <div className="input-group">
                          <span className="input-group-text align-items-start pt-3">
                            <MessageSquare size={18} />
                          </span>
                          <textarea
                            className="form-control"
                            id="motif"
                            name="motif"
                            rows="3"
                            value={formData.motif}
                            onChange={handleChange}
                            placeholder="Description du virement (ex: Paiement facture, Cadeau...)"
                          ></textarea>
                        </div>
                      </div>
                    </div>

                    {/* Transfer Summary */}
                    {formData.montant && formData.ribDestinataire && (
                      <div className="transfer-summary p-4 mb-4 rounded">
                        <h6 className="fw-bold mb-3">Récapitulatif</h6>
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted">Compte source:</span>
                          <span className="fw-semibold font-monospace">{formData.rib}</span>
                        </div>
                        <div className="d-flex justify-content-center my-2">
                          <ArrowRight size={20} className="text-primary" />
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted">Compte destinataire:</span>
                          <span className="fw-semibold font-monospace">{formData.ribDestinataire}</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Montant:</span>
                          <span className="fw-bold text-primary fs-5">{parseFloat(formData.montant).toLocaleString()} MAD</span>
                        </div>
                      </div>
                    )}

                    {/* Buttons */}
                    <div className="d-flex gap-3 mt-4 pt-3 border-top">
                      <button 
                        type="submit" 
                        className="btn btn-gradient-primary btn-lg flex-grow-1"
                        disabled={loading || (formData.montant && selectedAccount && parseFloat(formData.montant) > selectedAccount.solde)}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Virement en cours...
                          </>
                        ) : (
                          <>
                            <Send size={20} className="me-2" />
                            Valider le virement
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-lg"
                        onClick={() => navigate('/client/dashboard')}
                        disabled={loading}
                      >
                        Annuler
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Security Info */}
              <div className="alert alert-warning border-0 shadow-sm mt-4">
                <h6 className="alert-heading fw-bold mb-2">
                  <AlertCircle size={18} className="me-2" />
                  Sécurité
                </h6>
                <p className="mb-0 small">
                  Vérifiez attentivement le RIB du destinataire avant de valider le virement. 
                  Les virements sont immédiats et définitifs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientTransfer;
