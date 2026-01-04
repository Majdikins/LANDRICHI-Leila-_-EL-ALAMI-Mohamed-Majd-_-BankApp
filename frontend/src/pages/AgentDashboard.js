import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  UserPlus, 
  CreditCard,
  Users,
  TrendingUp,
  Activity,
  ArrowRight,
  Clock,
  CheckCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const AgentDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [stats, setStats] = useState({
    totalClients: 0,
    totalAccounts: 0,
    totalOperations: 0,
    activeAccounts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      // Note: These endpoints would need to be created in the backend
      // For now, we'll fetch available data and calculate statistics
      setLoading(true);
      
      // You'll need to create these endpoints in your backend
      // For demonstration, I'll show how to structure the calls
      const response = await api.get('/api/agent/statistics');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
      // Set default values if fetch fails
      setStats({
        totalClients: 0,
        totalAccounts: 0,
        totalOperations: 0,
        activeAccounts: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const statisticsCards = [
    { 
      icon: Users, 
      label: 'Total Clients', 
      value: stats.totalClients,
      bgGradient: '#091638'
    },
    { 
      icon: CreditCard, 
      label: 'Comptes actifs', 
      value: stats.activeAccounts,
      bgGradient: '#0a1a42'
    },
    { 
      icon: TrendingUp, 
      label: 'Total Comptes', 
      value: stats.totalAccounts,
      bgGradient: '#0d2354'
    },
    { 
      icon: Activity, 
      label: 'Opérations', 
      value: stats.totalOperations,
      bgGradient: '#112d66'
    }
  ];

  return (
    <>
      <Navbar />
      <div className="agent-dashboard-wrapper" style={{
        backgroundImage: `linear-gradient(rgba(53, 50, 95, 0.3), rgba(0, 0, 0, 0.3)), url(${process.env.PUBLIC_URL}/wallpaper2.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="container py-4">
          {/* Header Section */}
          <div className="row mb-4">
            <div className="col-lg-8">
              <h1 className="display-5 fw-bold mb-2 text-white">
                Tableau de bord Agent
              </h1>
              <p className="text-white fs-5 mb-0" style={{ opacity: 0.9 }}>
                <Clock size={18} className="me-2" style={{ verticalAlign: 'middle' }} />
                {currentTime.toLocaleDateString('fr-FR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })} - {currentTime.toLocaleTimeString('fr-FR')}
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <div className="agent-welcome-badge">
                <span className="badge bg-gradient-primary px-4 py-2 fs-6">
                  👋 Bienvenue, Agent
                </span>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="row g-4 mb-4">
            {loading ? (
              <div className="col-12 text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Chargement des statistiques...</span>
                </div>
              </div>
            ) : (
              statisticsCards.map((stat, index) => (
                <div key={index} className="col-md-6 col-xl-3">
                  <div className="stat-card card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="stat-icon-wrapper" style={{ background: stat.bgGradient }}>
                          <stat.icon size={24} color="white" />
                        </div>
                      </div>
                      <h6 className="text-muted mb-2 fw-normal">{stat.label}</h6>
                      <h2 className="fw-bold mb-0">{stat.value.toLocaleString()}</h2>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Quick Actions Section */}
          <div className="mb-3">
            <h5 className="fw-bold text-white">Actions rapides</h5>
          </div>
          
          <div className="row g-4">
            {/* Quick Actions */}
            <div className="col-lg-6">
              <Link to="/agent/create-client" className="text-decoration-none">
                <div className="action-card card border-0 shadow-sm h-100 hover-lift">
                  <div className="card-body p-5 text-center">
                    <div className="action-icon mb-4 mx-auto" style={{ background: '#091638', width: '80px', height: '80px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <UserPlus size={36} color="white" />
                    </div>
                    <h3 className="fw-bold mb-3">Nouveau client</h3>
                    <p className="text-muted mb-4">
                      Créer un compte client avec génération automatique des identifiants et envoi par email
                    </p>
                    <div className="d-inline-flex align-items-center fw-semibold" style={{ color: '#091638' }}>
                      <span>Commencer</span>
                      <ArrowRight size={20} className="ms-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-lg-6">
              <Link to="/agent/create-account" className="text-decoration-none">
                <div className="action-card card border-0 shadow-sm h-100 hover-lift">
                  <div className="card-body p-5 text-center">
                    <div className="action-icon mb-4 mx-auto" style={{ background: '#0a1a42', width: '80px', height: '80px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CreditCard size={36} color="white" />
                    </div>
                    <h3 className="fw-bold mb-3">Nouveau compte bancaire</h3>
                    <p className="text-muted mb-4">
                      Ouvrir un compte bancaire pour un client existant avec activation immédiate
                    </p>
                    <div className="d-inline-flex align-items-center fw-semibold" style={{ color: '#091638' }}>
                      <span>Commencer</span>
                      <ArrowRight size={20} className="ms-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AgentDashboard;

