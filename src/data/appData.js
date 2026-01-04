// src/data/appData.js
import Storage from '../utils/storage';

// 统一的数据键名
const KEYS = {
  USER_INFO: 'healthApp_userInfo',
  SETTINGS: 'healthApp_settings',
  FAVORITES: 'healthApp_favorites',
  DIET_RECORDS: 'healthApp_dietRecords',
  GOALS: 'healthApp_goals',
  ACHIEVEMENTS: 'healthApp_achievements'
};

// 默认数据
const DEFAULT_DATA = {
  userInfo: {
    name: '美食探索家',
    avatar: '🍃',
    level: '黄金会员',
    points: 1280,
    daysStreak: 15,
    joinDate: '2024-01-15'
  },
  
  settings: {
    notifications: true,
    darkMode: false,
    autoSave: true,
    waterReminder: true,
    mealReminder: false
  },
  
  favorites: [101, 102, 103, 104, 105],
  
  goals: {
    dailyCalories: 1800,
    dailyProtein: 70,
    dailyWater: 2000,
    dailyExercise: 30,
    dailyFruits: 5
  },
  
  dietRecords: [
    {
      id: 1,
      date: new Date().toISOString().split('T')[0],
      meals: [
        { time: '08:30', type: '早餐', food: '燕麦牛奶粥 + 苹果', calories: 332, protein: 12 },
        { time: '12:15', type: '午餐', food: '鸡胸肉沙拉', calories: 320, protein: 25 },
        { time: '18:45', type: '晚餐', food: '番茄鸡蛋面', calories: 380, protein: 15 }
      ],
      totalCalories: 1032,
      totalProtein: 52
    }
  ],
  
  achievements: {
    earned: [1, 2, 3],
    progress: {
      4: { current: 32, total: 50 },
      5: { current: 12, total: 20 },
      6: { current: 15, total: 30 }
    }
  }
};

// 数据管理类
class AppData {
  static init() {
    Object.keys(KEYS).forEach(key => {
      const dataKey = KEYS[key];
      if (!Storage.get(dataKey)) {
        const defaultKey = key.toLowerCase().replace(/_([a-z])/g, (m, p1) => p1.toUpperCase());
        Storage.set(dataKey, DEFAULT_DATA[defaultKey]);
      }
    });
  }

  static get(key) {
    const dataKey = KEYS[key];
    if (!dataKey) return null;
    
    const defaultKey = key.toLowerCase().replace(/_([a-z])/g, (m, p1) => p1.toUpperCase());
    return Storage.get(dataKey, DEFAULT_DATA[defaultKey]);
  }

  static set(key, value) {
    const dataKey = KEYS[key];
    if (dataKey) {
      return Storage.set(dataKey, value);
    }
    return false;
  }

  static getUserInfo() {
    return this.get('USER_INFO');
  }
  
  static getSettings() {
    return this.get('SETTINGS');
  }
  
  static getFavorites() {
    return this.get('FAVORITES');
  }
  
  static getDietRecords() {
    return this.get('DIET_RECORDS');
  }
  
  static getGoals() {
    return this.get('GOALS');
  }
  
  static getAchievements() {
    return this.get('ACHIEVEMENTS');
  }

  static updateUserInfo(newInfo) {
    const current = this.getUserInfo();
    return this.set('USER_INFO', { ...current, ...newInfo });
  }
  
  static updateSettings(newSettings) {
    const current = this.getSettings();
    return this.set('SETTINGS', { ...current, ...newSettings });
  }
  
  static updateFavorites(favorites) {
    return this.set('FAVORITES', favorites);
  }
  
  static addDietRecord(record) {
    const records = this.getDietRecords();
    const newRecord = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...record
    };
    const newRecords = [newRecord, ...records];
    return this.set('DIET_RECORDS', newRecords.slice(0, 100));
  }
  
  static updateGoals(goals) {
    return this.set('GOALS', { ...this.getGoals(), ...goals });
  }
  
  static updateAchievementProgress(achievementId, progress) {
    const achievements = this.getAchievements();
    achievements.progress[achievementId] = progress;
    return this.set('ACHIEVEMENTS', achievements);
  }
  
  static unlockAchievement(achievementId) {
    const achievements = this.getAchievements();
    if (!achievements.earned.includes(achievementId)) {
      achievements.earned.push(achievementId);
      delete achievements.progress[achievementId];
      return this.set('ACHIEVEMENTS', achievements);
    }
    return false;
  }
}

AppData.init();

export default AppData;
export { KEYS, DEFAULT_DATA };