// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import UserManager from '../data/userManager';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = UserManager.isLoggedIn();
  
  if (!isLoggedIn) {
    // 用户未登录，重定向到登录页
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default ProtectedRoute;