// src/data/userManager.js
import Storage from '../utils/storage';

const USER_KEY = 'healthApp_users';
const CURRENT_USER_KEY = 'healthApp_currentUser';

class UserManager {
  // 初始化用户数据
  static init() {
    if (!Storage.get(USER_KEY)) {
      Storage.set(USER_KEY, {});
    }
  }

  // 手机号登录/注册
  static phoneLogin(phoneNumber) {
    // 验证手机号格式
    if (!phoneNumber || phoneNumber.length !== 11) {
      return { success: false, message: '请输入正确的手机号' };
    }

    const email = `${phoneNumber}@health.com`;
    const users = Storage.get(USER_KEY, {});
    
    let user = users[email];
    
    if (!user) {
      // 新用户注册
      user = {
        email,
        phoneNumber,
        username: `用户${phoneNumber.slice(-4)}`,
        avatar: '👤',
        joinDate: new Date().toISOString().split('T')[0],
        lastLogin: new Date().toISOString(),
        isActive: true
      };
      users[email] = user;
      Storage.set(USER_KEY, users);
    } else {
      // 更新最后登录时间
      user.lastLogin = new Date().toISOString();
      users[email] = user;
      Storage.set(USER_KEY, users);
    }
    
    // 保存当前用户会话
    const sessionData = {
      email: user.email,
      phoneNumber: user.phoneNumber,
      username: user.username,
      avatar: user.avatar,
      loginTime: new Date().toISOString()
    };
    
    Storage.set(CURRENT_USER_KEY, sessionData);
    
    return { 
      success: true, 
      message: '登录成功',
      user: sessionData
    };
  }

  // 获取当前用户
  static getCurrentUser() {
    return Storage.get(CURRENT_USER_KEY);
  }

  // 检查是否已登录
  static isLoggedIn() {
    const user = this.getCurrentUser();
    return !!user;
  }

  // 退出登录
  static logout() {
    const user = this.getCurrentUser();
    if (user) {
      const users = Storage.get(USER_KEY, {});
      if (users[user.email]) {
        users[user.email].isActive = false;
        Storage.set(USER_KEY, users);
      }
    }
    Storage.remove(CURRENT_USER_KEY);
    return { success: true, message: '已退出登录' };
  }

  // 更新用户信息
  static updateUserInfo(updates) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: '未登录' };
    
    const users = Storage.get(USER_KEY, {});
    if (users[currentUser.email]) {
      // 更新用户数据
      users[currentUser.email] = { 
        ...users[currentUser.email], 
        ...updates 
      };
      Storage.set(USER_KEY, users);
      
      // 更新当前会话
      const updatedSession = {
        ...currentUser,
        ...updates
      };
      Storage.set(CURRENT_USER_KEY, updatedSession);
      
      return { success: true, message: '更新成功', user: updatedSession };
    }
    return { success: false, message: '用户不存在' };
  }

  // 获取所有用户（仅开发用）
  static getAllUsers() {
    return Storage.get(USER_KEY, {});
  }

  // 获取用户统计数据
  static getUserStats() {
    const users = this.getAllUsers();
    const currentUser = this.getCurrentUser();
    
    return {
      totalUsers: Object.keys(users).length,
      currentUser: currentUser,
      activeUsers: Object.values(users).filter(u => u.isActive).length
    };
  }
}

// 初始化
UserManager.init();

export default UserManager;