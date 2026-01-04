// src/utils/backupManager.js
import AppData, { KEYS } from '../data/appData';

class BackupManager {
  // 导出所有数据为JSON文件
  static exportData() {
    try {
      const allData = {};
      
      // 收集所有数据
      Object.keys(KEYS).forEach(key => {
        allData[key] = AppData.get(key);
      });

      // 添加元数据
      const backupData = {
        appName: '健康饮食助手',
        version: '1.0.0',
        exportDate: new Date().toISOString(),
        data: allData
      };

      // 创建下载
      const dataStr = JSON.stringify(backupData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `health_app_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      return { success: true, message: '备份已下载' };
    } catch (error) {
      return { success: false, message: `备份失败: ${error.message}` };
    }
  }

  // 从JSON文件导入数据
  static importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const backupData = JSON.parse(event.target.result);
          
          // 验证备份文件格式
          if (!backupData.data || !backupData.appName) {
            reject(new Error('无效的备份文件格式'));
            return;
          }

          // 恢复数据
          Object.keys(backupData.data).forEach(key => {
            if (KEYS[key]) {
              AppData.set(key, backupData.data[key]);
            }
          });

          resolve({
            success: true,
            message: `数据恢复成功！共恢复 ${Object.keys(backupData.data).length} 项数据`
          });
        } catch (error) {
          reject(new Error(`解析备份文件失败: ${error.message}`));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('读取文件失败'));
      };
      
      reader.readAsText(file);
    });
  }

  // 获取数据统计
  static getStats() {
    const stats = {
      collections: AppData.getFavorites().length,
      records: AppData.getDietRecords().length,
      achievements: AppData.getAchievements().earned.length,
      lastBackup: localStorage.getItem('healthApp_lastBackup') || '从未备份'
    };
    return stats;
  }

  // 设置自动备份（每天一次）
  static setupAutoBackup() {
    const today = new Date().toISOString().split('T')[0];
    const lastBackupDate = localStorage.getItem('healthApp_lastBackupDate');
    
    if (lastBackupDate !== today) {
      // 可以在这里添加自动备份到云端的逻辑
      localStorage.setItem('healthApp_lastBackupDate', today);
      console.log('自动备份检查完成');
    }
  }
}

export default BackupManager;