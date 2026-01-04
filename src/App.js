// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// 导入Layout和组件
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// 导入页面
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import DiaryPage from './pages/DiaryPage';
import FoodLibraryPage from './pages/FoodLibraryPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import ProfilePage from './pages/ProfilePage';
import SubPage from './pages/SubPage';
import BackupPage from './components/BackupPage';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          {/* 公开路由 */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          
          {/* 需要登录的路由 */}
          <Route path="/home" element={
            <ProtectedRoute>
              <Layout>
                <HomePage />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/diary" element={
            <ProtectedRoute>
              <Layout>
                <DiaryPage />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/library" element={
            <ProtectedRoute>
              <Layout>
                <FoodLibraryPage />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <Layout>
                <ProfilePage />
              </Layout>
            </ProtectedRoute>
          } />
          
          {/* 二级页面 */}
          <Route path="/subpage" element={
            <ProtectedRoute>
              <SubPage />
            </ProtectedRoute>
          } />
          
          {/* 备份页面 */}
          <Route path="/backup" element={
            <ProtectedRoute>
              <Layout>
                <BackupPage />
              </Layout>
            </ProtectedRoute>
          } />
          
          {/* 食谱详情页 */}
          <Route path="/recipe/:id" element={
            <ProtectedRoute>
              <RecipeDetailPage />
            </ProtectedRoute>
          } />
          
          {/* 404重定向 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;