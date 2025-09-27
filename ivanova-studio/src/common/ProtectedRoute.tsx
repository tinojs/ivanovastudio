import React from 'react';
import { Navigate } from 'react-router-dom';

const isAuthenticated = () => {
    // Replace with real auth logic
      return Boolean(localStorage.getItem('auth'));
};

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    return isAuthenticated() ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
