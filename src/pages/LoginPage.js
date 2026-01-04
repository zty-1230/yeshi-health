// src/pages/LoginPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserManager from '../data/userManager';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  
  // 状态管理
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // 检查是否有已保存的登录状态
  useEffect(() => {
    const isLoggedIn = UserManager.isLoggedIn();
    if (isLoggedIn) {
      // 如果已登录，直接跳转到首页
      navigate('/home');
    }
  }, [navigate]);

  // 处理手机号输入
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // 只保留数字
    if (value.length <= 11) {
      setPhoneNumber(value);
    }
  };

  // 处理验证码输入
  const handleCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // 只保留数字
    if (value.length <= 6) {
      setVerificationCode(value);
    }
  };

  // 获取验证码
  const handleGetVerificationCode = () => {
    if (!phoneNumber || phoneNumber.length !== 11) {
      setMessage({ type: 'error', text: '请输入正确的手机号' });
      return;
    }

    // 开始倒计时
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // 模拟发送验证码
    setMessage({ 
      type: 'info', 
      text: `验证码 123456 已发送到 ${phoneNumber}（演示模式）` 
    });

    // 5秒后清除消息
    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 5000);
  };

  // 处理登录
  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!phoneNumber || phoneNumber.length !== 11) {
      setMessage({ type: 'error', text: '请输入正确的手机号' });
      return;
    }

    if (!verificationCode) {
      setMessage({ type: 'error', text: '请输入验证码' });
      return;
    }

    // 验证码验证（演示模式固定为123456）
    if (verificationCode !== '123456') {
      setMessage({ type: 'error', text: '验证码错误，请使用 123456' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // 使用手机号登录/注册
      const result = UserManager.phoneLogin(phoneNumber);
      
      if (result.success) {
        setMessage({ type: 'success', text: '登录成功！正在跳转...' });
        
        // 延迟跳转到首页
        setTimeout(() => {
          navigate('/home');
        }, 1000);
      } else {
        setMessage({ type: 'error', text: result.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '登录失败，请重试' });
    } finally {
      setLoading(false);
    }
  };

  // 快速体验（演示账号）
  const handleQuickLogin = () => {
    setPhoneNumber('13800138000');
    setVerificationCode('123456');
    
    const result = UserManager.phoneLogin('13800138000');
    if (result.success) {
      setMessage({ type: 'success', text: '演示账号登录成功！正在跳转...' });
      setTimeout(() => navigate('/home'), 1000);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* 应用Logo和标题 */}
        <div className="login-header">
          <div className="app-logo">🥗</div>
          <h1 className="app-title">叶食</h1>
          <p className="app-subtitle">健康饮食，美好生活</p>
        </div>

        {/* 欢迎语 */}
        <div className="welcome-text">
          <h2>Hello</h2>
          <p>欢迎来到叶食</p>
        </div>

        {/* 登录表单 */}
        <form className="login-form" onSubmit={handleLogin}>
          {/* 手机号输入 */}
          <div className="form-group phone-group">
            <div className="country-code">+86</div>
            <div className="separator">|</div>
            <input
              type="tel"
              placeholder="请输入手机号"
              value={phoneNumber}
              onChange={handlePhoneChange}
              maxLength="11"
              required
              disabled={loading}
            />
          </div>

          {/* 验证码输入 */}
          <div className="form-group code-group">
            <input
              type="tel"
              placeholder="请输入验证码"
              value={verificationCode}
              onChange={handleCodeChange}
              maxLength="6"
              required
              disabled={loading}
            />
            <button
              type="button"
              className={`get-code-btn ${countdown > 0 ? 'disabled' : ''}`}
              onClick={handleGetVerificationCode}
              disabled={countdown > 0 || loading}
            >
              {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
            </button>
          </div>

          {/* 消息提示 */}
          {message.text && (
            <div className={`message ${message.type}`}>
              {message.text}
            </div>
          )}

          {/* 登录按钮 */}
          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? '登录中...' : '立即登录'}
          </button>

          {/* 快速体验 */}
          <div className="quick-login-section">
            <button 
              type="button" 
              className="quick-login-btn"
              onClick={handleQuickLogin}
              disabled={loading}
            >
              🚀 快速体验（演示账号）
            </button>
          </div>

          {/* 注册提示 */}
          <div className="register-hint">
            <p>未注册的手机号验证后即可完成注册</p>
          </div>

          {/* 服务条款 */}
          <div className="terms-notice">
            <p>
              登录即表示您同意我们的
              <a href="#" onClick={(e) => { e.preventDefault(); alert('服务条款页面'); }}>《服务条款》</a>
              和
              <a href="#" onClick={(e) => { e.preventDefault(); alert('隐私政策页面'); }}>《隐私政策》</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;