import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  TrendingUp, 
  TrendingDown, 
  Send, 
  Eye, 
  EyeOff,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Wallet
} from 'lucide-react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const ClientDashboard = () => {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [selectedRib, setSelectedRib] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showRib, setShowRib] = useState(false);

  useEffect(() => {
    loadDashboard(0);
  }, [selectedRib]);

  const loadDashboard = async (page = 0) => {
    try {
      setLoading(true);
      const params = {
        ...(selectedRib && { rib: selectedRib }),
        page: page,
        size: 10
      };
      const response = await api.get('/api/client/dashboard', { params });
      setDashboard(response.data);
      setCurrentPage(response.data.currentPage);
      setTotalPages(response.data.totalPages);
      if (!selectedRib && response.data.bankAccounts?.length > 0) {
        setSelectedRib(response.data.rib);
      }
      setError('');
    } catch (err) {
      setError(err.response?.data || 'Erreur lors du chargement du tableau de bord');
    } finally {
      setLoading(false);
    }
  };

  const handleAccountChange = (e) => {
    setSelectedRib(e.target.value);
    setCurrentPage(0);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    loadDashboard(newPage);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="client-dashboard-wrapper">
          <div className="container py-5">
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
              <div className="text-center">
                <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Chargement...</span>
                </div>
                <p className="text-muted">Chargement de vos informations...</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="client-dashboard-wrapper" style={{
        backgroundImage: `linear-gradient(rgba(53, 50, 95, 0.3), rgba(0, 0, 0, 0.3)), url(${process.env.PUBLIC_URL}/wallpaper2.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="container py-4">
          {/* Header */}
          <div className="row mb-4">
            <div className="col-lg-8">
              <h1 className="display-5 fw-bold mb-2 text-white">Mon tableau de bord</h1>
              {dashboard && dashboard.clientPrenom && dashboard.clientNom && (
                <p className="text-white fs-5 mb-2" style={{ opacity: 0.95 }}>
                  Bienvenue, <strong>{dashboard.clientPrenom} {dashboard.clientNom}</strong>
                </p>
              )}
              <p className="text-white fs-6" style={{ opacity: 0.9 }}>Gérez vos comptes et transactions</p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <button 
                className="btn btn-gradient-primary btn-lg shadow"
                onClick={() => navigate('/client/transfer')}
              >
                <Send size={20} className="me-2" />
                Nouveau virement
              </button>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show shadow-sm" role="alert">
              <strong>Erreur:</strong> {error}
              <button type="button" className="btn-close" onClick={() => setError('')}></button>
            </div>
          )}

          {dashboard && (
            <>
              {/* Account Selector */}
              {dashboard.bankAccounts && dashboard.bankAccounts.length > 1 && (
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-body p-4">
                    <label htmlFor="accountSelect" className="form-label fw-semibold mb-3 d-flex align-items-center">
                      <Wallet size={18} className="me-2 text-primary" />
                      Sélectionner un compte
                    </label>
                    <select
                      className="form-select form-select-lg"
                      id="accountSelect"
                      value={selectedRib}
                      onChange={handleAccountChange}
                    >
                      {dashboard.bankAccounts.map((account) => (
                        <option key={account.rib} value={account.rib}>
                          {account.rib} - {account.solde.toLocaleString()} MAD
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Balance Card */}
              <div className="balance-card card border-0 shadow-lg mb-4">
                <div className="card-body p-5">
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <div>
                      <h6 className="text-white-50 mb-2 fw-normal">Solde disponible</h6>
                      <h1 className="display-3 fw-bold text-white mb-0">
                        {dashboard.solde.toLocaleString()} <span className="fs-3">MAD</span>
                      </h1>
                    </div>
                    <div className="balance-icon">
                      <CreditCard size={40} />
                    </div>
                  </div>
                  <div className="row g-0 mt-4">
                    <div className="col">
                      <div className="text-white-50 small mb-1">RIB</div>
                      <div className="text-white fw-semibold">
                        {showRib ? dashboard.rib : '•••• •••• •••• •••• •••• ••••'}
                      </div>
                    </div>
                    <div className="col-auto">
                      <button 
                        className="btn btn-light btn-sm" 
                        title={showRib ? "Masquer le RIB" : "Afficher le RIB"}
                        onClick={() => setShowRib(!showRib)}
                      >
                        {showRib ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Operations List */}
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 pt-4 pb-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0 d-flex align-items-center">
                      <Calendar size={20} className="me-2 text-primary" />
                      Dernières opérations
                    </h5>
                    {dashboard.operations && dashboard.operations.length > 0 && (
                      <span className="badge bg-light text-dark">
                        {dashboard.operations.length} opérations
                      </span>
                    )}
                  </div>
                </div>
                <div className="card-body p-0">
                  {dashboard.operations && dashboard.operations.length > 0 ? (
                    <div className="operations-list">
                      {dashboard.operations.map((operation) => (
                        <div
                          key={operation.id}
                          className="operation-item p-4 border-bottom"
                        >
                          <div className="d-flex align-items-center">
                            <div className={`operation-icon-circle me-3 ${operation.type === 'DEBIT' ? 'debit' : 'credit'}`}>
                              {operation.type === 'DEBIT' ? (
                                <ArrowUpRight size={20} />
                              ) : (
                                <ArrowDownRight size={20} />
                              )}
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="mb-1 fw-semibold">{operation.intitule}</h6>
                              <small className="text-muted d-flex align-items-center">
                                <Calendar size={14} className="me-1" />
                                {new Date(operation.dateOperation).toLocaleString('fr-FR')}
                              </small>
                            </div>
                            <div className="text-end">
                              <div className={`fs-5 fw-bold ${operation.type === 'DEBIT' ? 'text-danger' : 'text-success'}`}>
                                {operation.type === 'DEBIT' ? '-' : '+'} {operation.montant.toLocaleString()} MAD
                              </div>
                              {operation.type === 'DEBIT' ? (
                                <div className="badge bg-danger-subtle text-danger mt-1">Débit</div>
                              ) : (
                                <div className="badge bg-success-subtle text-success mt-1">Crédit</div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-5 text-center">
                      <div className="mb-3 text-muted">
                        <Calendar size={48} />
                      </div>
                      <h6 className="text-muted">Aucune opération disponible</h6>
                      <p className="text-muted small mb-0">Vos transactions apparaîtront ici</p>
                    </div>
                  )}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="card-footer bg-white border-0 pt-3 pb-4">
                    <nav aria-label="Page navigation">
                      <ul className="pagination justify-content-center mb-0">
                        <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
                          <button 
                            className="page-link" 
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 0}
                          >
                            Précédent
                          </button>
                        </li>
                        
                        {[...Array(totalPages)].map((_, index) => (
                          <li key={index} className={`page-item ${currentPage === index ? 'active' : ''}`}>
                            <button 
                              className="page-link" 
                              onClick={() => handlePageChange(index)}
                            >
                              {index + 1}
                            </button>
                          </li>
                        ))}
                        
                        <li className={`page-item ${currentPage === totalPages - 1 ? 'disabled' : ''}`}>
                          <button 
                            className="page-link" 
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages - 1}
                          >
                            Suivant
                          </button>
                        </li>
                      </ul>
                    </nav>
                    <div className="text-center mt-3">
                      <small className="text-muted">
                        Page {currentPage + 1} sur {totalPages} • {dashboard?.totalOperations || 0} opérations au total
                      </small>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default ClientDashboard;

