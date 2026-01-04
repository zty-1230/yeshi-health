import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// ============ PWA功能代码 ============

// 1. 注册Service Worker
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  window.addEventListener('load', () => {
    const swUrl = `${process.env.PUBLIC_URL}/service-worker.js`;
    
    navigator.serviceWorker.register(swUrl)
      .then(registration => {
        console.log('✅ Service Worker注册成功:', registration);
        
        // 检查更新
        registration.onupdatefound = () => {
          const installingWorker = registration.installing;
          if (installingWorker == null) return;
          
          installingWorker.onstatechange = () => {
            if (installingWorker.state === 'installed') {
              if (navigator.serviceWorker.controller) {
                // 新版本可用
                console.log('🔄 新内容已就绪，请刷新页面');
                showUpdateNotification();
              } else {
                // 首次安装
                console.log('✅ 内容已缓存，可离线使用');
              }
            }
          };
        };
      })
      .catch(error => {
        console.log('❌ Service Worker注册失败:', error);
      });
  });
}

// 2. 处理安装到桌面功能
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  // 阻止Chrome自动显示提示
  e.preventDefault();
  
  // 保存事件，以便稍后触发
  deferredPrompt = e;
  
  console.log('📱 可以安装到桌面');
  
  // 延迟3秒显示安装提示
  setTimeout(() => {
    showInstallPrompt();
  }, 3000);
});

// 3. 显示安装提示
function showInstallPrompt() {
  if (!deferredPrompt) return;
  
  const installModal = document.createElement('div');
  installModal.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border: 2px solid #4CAF50;
    border-radius: 12px;
    padding: 20px;
    z-index: 10000;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    max-width: 300px;
    animation: slideIn 0.5s ease;
  `;
  
  installModal.innerHTML = `
    <style>
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    </style>
    <div style="display: flex; align-items: center; margin-bottom: 15px;">
      <div style="font-size: 28px; margin-right: 12px;">📱</div>
      <div>
        <h3 style="margin: 0 0 5px 0; color: #333;">安装叶食APP</h3>
        <p style="margin: 0; color: #666; font-size: 14px;">添加到桌面，快速访问</p>
      </div>
    </div>
    <div style="display: flex; gap: 10px;">
      <button id="installYes" style="
        flex: 1;
        background: #4CAF50;
        color: white;
        border: none;
        padding: 12px;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
      ">立即安装</button>
      <button id="installNo" style="
        flex: 1;
        background: #f5f5f5;
        color: #666;
        border: none;
        padding: 12px;
        border-radius: 8px;
        cursor: pointer;
      ">以后再说</button>
    </div>
  `;
  
  document.body.appendChild(installModal);
  
  // 安装按钮点击
  document.getElementById('installYes').addEventListener('click', async () => {
    if (!deferredPrompt) return;
    
    // 显示安装提示
    deferredPrompt.prompt();
    
    // 等待用户选择
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('✅ 用户接受了安装');
      showMessage('安装成功！请在桌面查找"叶食"图标');
    } else {
      console.log('❌ 用户拒绝了安装');
    }
    
    // 清除保存的提示
    deferredPrompt = null;
    
    // 移除弹窗
    document.body.removeChild(installModal);
  });
  
  // 关闭按钮点击
  document.getElementById('installNo').addEventListener('click', () => {
    document.body.removeChild(installModal);
  });
  
  // 5秒后自动关闭
  setTimeout(() => {
    if (document.body.contains(installModal)) {
      document.body.removeChild(installModal);
    }
  }, 5000);
}

// 4. 显示更新通知
function showUpdateNotification() {
  const updateMsg = document.createElement('div');
  updateMsg.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: #4CAF50;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 10001;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    gap: 10px;
  `;
  
  updateMsg.innerHTML = `
    <span>🔄 新版本可用</span>
    <button id="refreshBtn" style="
      background: rgba(255,255,255,0.2);
      border: 1px solid white;
      color: white;
      padding: 4px 12px;
      border-radius: 4px;
      cursor: pointer;
      margin-left: 10px;
    ">刷新</button>
  `;
  
  document.body.appendChild(updateMsg);
  
  document.getElementById('refreshBtn').addEventListener('click', () => {
    window.location.reload();
  });
  
  // 10秒后自动移除
  setTimeout(() => {
    if (document.body.contains(updateMsg)) {
      document.body.removeChild(updateMsg);
    }
  }, 10000);
}

// 5. 显示消息提示
function showMessage(text) {
  const msg = document.createElement('div');
  msg.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0,0,0,0.8);
    color: white;
    padding: 15px 25px;
    border-radius: 10px;
    z-index: 10002;
  `;
  msg.textContent = text;
  
  document.body.appendChild(msg);
  
  setTimeout(() => {
    if (document.body.contains(msg)) {
      document.body.removeChild(msg);
    }
  }, 2000);
}

// 6. 监听应用安装成功
window.addEventListener('appinstalled', () => {
  console.log('🎉 应用已安装到桌面');
  deferredPrompt = null;
});

// ============ PWA代码结束 ============