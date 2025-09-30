import React from 'react';
import { Navigate } from 'react-router-dom';

const isAuthenticated = () => {
    // Replace with real auth logic
      return Boolean(sessionStorage.getItem('auth_token'));
};

interface ProtectedRouteProps {
    children: React.ReactElement;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    return isAuthenticated() ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
