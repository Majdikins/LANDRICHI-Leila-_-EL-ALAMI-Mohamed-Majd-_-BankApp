import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Chargement...</span>
      </div>
    </div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          Vous n'avez pas le droit d'accéder à cette fonctionnalité. Veuillez contacter votre administrateur.
        </div>
      </div>
    );
  }

  return children;
};

export default PrivateRoute;

