// src/components/BackupPage.js
import React, { useState, useRef } from 'react';
import BackupManager from '../utils/backupManager';
import AppData from '../data/appData';
import './BackupPage.css';

const BackupPage = () => {
  const [stats, setStats] = useState(BackupManager.getStats());
  const [importing, setImporting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);

  // 导出数据
  const handleExport = () => {
    const result = BackupManager.exportData();
    if (result.success) {
      setMessage({ type: 'success', text: '✅ 备份已下载到本地' });
      localStorage.setItem('healthApp_lastBackup', new Date().toLocaleString());
      setStats(BackupManager.getStats());
    } else {
      setMessage({ type: 'error', text: `❌ ${result.message}` });
    }
  };

  // 导入数据
  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!file.name.endsWith('.json')) {
      setMessage({ type: 'error', text: '❌ 请选择JSON格式的备份文件' });
      return;
    }

    setImporting(true);
    setMessage({ type: 'info', text: '正在导入数据...' });

    try {
      const result = await BackupManager.importData(file);
      setMessage({ type: 'success', text: result.message });
      setStats(BackupManager.getStats());
      
      // 3秒后刷新页面
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    } catch (error) {
      setMessage({ type: 'error', text: `❌ ${error.message}` });
    } finally {
      setImporting(false);
      // 清空文件输入
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // 重置所有数据
  const handleReset = () => {
    if (window.confirm('⚠️ 确定要重置所有数据吗？此操作不可撤销！\n\n所有收藏、记录、设置都将恢复为默认值。')) {
      // 清空所有数据键
      const keys = [
        'healthApp_userInfo',
        'healthApp_settings',
        'healthApp_favorites',
        'healthApp_dietRecords',
        'healthApp_goals',
        'healthApp_achievements'
      ];
      
      keys.forEach(key => {
        localStorage.removeItem(key);
      });
      
      // 重新初始化
      AppData.init();
      setMessage({ type: 'success', text: '✅ 数据已重置为默认值' });
      setStats(BackupManager.getStats());
      
      // 2秒后刷新
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  };

  return (
    <div className="backup-page">
      <div className="backup-header">
        <h2>📦 数据管理</h2>
        <p className="subtitle">备份、恢复或重置你的应用数据</p>
      </div>

      {/* 数据统计卡片 */}
      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-icon">❤️</div>
          <div className="stat-content">
            <div className="stat-value">{stats.collections}</div>
            <div className="stat-label">收藏食谱</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <div className="stat-value">{stats.records}</div>
            <div className="stat-label">饮食记录</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-content">
            <div className="stat-value">{stats.achievements}</div>
            <div className="stat-label">解锁成就</div>
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="action-buttons">
        <button className="action-btn export-btn" onClick={handleExport}>
          <span className="btn-icon">📥</span>
          <span className="btn-text">备份数据到本地</span>
          <span className="btn-desc">下载JSON文件保存</span>
        </button>
        
        <div className="import-section">
          <button
            className="action-btn import-btn"
            onClick={() => fileInputRef.current?.click()}
            disabled={importing}
          >
            <span className="btn-icon">📤</span>
            {importing ? (
              <span className="btn-text">导入中...</span>
            ) : (
              <span className="btn-text">从备份恢复</span>
            )}
            <span className="btn-desc">选择之前下载的JSON文件</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </div>
        
        <button className="action-btn reset-btn" onClick={handleReset}>
          <span className="btn-icon">🔄</span>
          <span className="btn-text">重置所有数据</span>
          <span className="btn-desc">恢复为默认设置</span>
        </button>
      </div>

      {/* 消息提示 */}
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* 使用说明 */}
      <div className="instructions">
        <h3>💡 使用说明</h3>
        <ul>
          <li><strong>备份数据</strong>：定期下载备份文件到手机或电脑</li>
          <li><strong>恢复数据</strong>：更换设备时使用之前的备份文件</li>
          <li><strong>重置数据</strong>：清除所有个人数据，恢复初始状态</li>
          <li>最后一次备份：<strong>{stats.lastBackup}</strong></li>
        </ul>
      </div>

      {/* 温馨提示 */}
      <div className="warning-box">
        <span className="warning-icon">⚠️</span>
        <p>
          <strong>重要提示：</strong>
          数据仅保存在本地浏览器中，清除浏览器缓存会导致数据丢失。
          请定期备份重要数据！
        </p>
      </div>
    </div>
  );
};

export default BackupPage;