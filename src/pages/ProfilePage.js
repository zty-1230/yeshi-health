import React from 'react';
import { useNavigate } from 'react-router-dom';
import UserManager from '../data/userManager'; // 确保有这个文件
import './ProfilePage.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  
  // 获取当前登录用户
  const currentUser = UserManager.getCurrentUser() || {
    name: '用户',
    phone: '13800138000',
    avatar: '👤'
  };
  
  // 用户信息
  const userInfo = {
    name: currentUser.username || currentUser.name || '用户',
    phone: currentUser.phoneNumber || currentUser.phone || '13800138000',
    level: '美食达人',
    points: 128,
    avatar: currentUser.avatar || '👤'
  };
  
  // 快捷功能列表
  const quickActions = [
    { id: 1, icon: '❤️', title: '我的收藏', desc: '查看收藏的食谱', page: 'collections' },
    { id: 2, icon: '📝', title: '我的手账', desc: '查看饮食记录', page: 'history' },
    { id: 3, icon: '🎯', title: '目标设定', desc: '设定健康目标', page: 'goals' },
    { id: 4, icon: '🏆', title: '我的成就', desc: '查看已获成就', page: 'achievements' },
    { id: 5, icon: '⚙️', title: '设置', desc: '应用设置', page: 'settings' },
    { id: 6, icon: '❓', title: '帮助与反馈', desc: '使用帮助', page: 'help' }
  ];
  
  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？')) {
      // 调用退出登录方法
      if (UserManager.logout) {
        UserManager.logout();
      }
      // 跳转到登录页面
      navigate('/login');
    }
  };
  
  return (
    <div className="profile-page">
      {/* 顶部用户信息 */}
      <div className="user-section">
        <div className="user-info">
          <div className="avatar-circle">
            <span className="avatar-emoji">{userInfo.avatar}</span>
          </div>
          <div className="user-details">
            <h1 className="user-name">{userInfo.name}</h1>
            <div className="user-badges">
              <span className="user-level">📱 {userInfo.phone}</span>
              <span className="user-level">{userInfo.level}</span>
              <span className="user-points">✨ {userInfo.points} 积分</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* 快捷功能网格 */}
      <div className="quick-actions-section">
        <h2 className="section-title">快捷功能</h2>
        <div className="quick-actions-grid">
          {quickActions.map(item => (
            <div 
              key={item.id}
              className="quick-action-card"
              onClick={() => navigate('/subpage', { state: { pageType: item.page } })}
            >
              <div className="action-icon">{item.icon}</div>
              <div className="action-content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
              <div className="action-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* 数据管理卡片 */}
      <div className="data-management-section">
        <div 
          className="data-management-card" 
          onClick={() => navigate('/backup')}
        >
          <div className="data-icon">📦</div>
          <div className="data-content">
            <h4>数据管理</h4>
            <p>备份、恢复或重置数据</p>
          </div>
          <div className="data-arrow">→</div>
        </div>
      </div>
      
      {/* 退出登录按钮 */}
      <div className="logout-section">
        <button 
          className="logout-btn" 
          onClick={handleLogout}
        >
          🚪 退出登录
        </button>
      </div>
      
      {/* 底部页脚 - 修复第222行 */}
      <div className="profile-footer">
        <div className="help-section">
          <p>需要帮助？</p>
          <button 
            className="help-button"
            onClick={() => navigate('/subpage', { state: { pageType: 'help' } })}
          >
            访问帮助中心
          </button>
        </div>
        <p className="version-info">叶食 v1.0.0</p>
      </div>
    </div>
  );
};

export default ProfilePage;