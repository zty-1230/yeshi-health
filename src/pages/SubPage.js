import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AppData from '../data/appData';
import './SubPage.css';

const SubPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { pageType = 'collections' } = location.state || {};

  // 动态数据状态
  const [dynamicData, setDynamicData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 使用 useMemo 固定 pageData 引用
  const pageData = useMemo(() => ({
    collections: {
      title: '我的收藏',
      icon: '❤️',
      items: [
        {
          id: 1,
          name: '木耳炒山药',
          desc: '180 kcal · 20分钟 · 简单',
          icon: '🍄',
          category: '中式',
          savedDate: '2024-01-20',
          recipeId: 101
        },
        // ... 其他收藏项（保持不变）
      ],
      emptyText: '还没有收藏任何食谱',
      emptyIcon: '📚'
    },
    history: {
    title: '我的手账',
    icon: '📝',
    items: [
      {
        id: 1,
        name: '早餐记录',
        desc: '2024-01-28 · 350 kcal',
        icon: '🍳',
        category: '早餐',
        date: '2024-01-28',
        recipeId: 201
      },
      {
        id: 2,
        name: '午餐记录',
        desc: '2024-01-28 · 520 kcal',
        icon: '🍱',
        category: '午餐',
        date: '2024-01-28',
        recipeId: 202
      },
      {
        id: 3,
        name: '晚餐记录',
        desc: '2024-01-28 · 480 kcal',
        icon: '🍲',
        category: '晚餐',
        date: '2024-01-28',
        recipeId: 203
      },
      {
        id: 4,
        name: '加餐记录',
        desc: '2024-01-28 · 150 kcal',
        icon: '🍎',
        category: '加餐',
        date: '2024-01-28',
        recipeId: 204
      }
    ],
    emptyText: '还没有饮食记录',
    emptyIcon: '📅'
  },
  
  // ✅ 添加这个 - 目标设定页面
  goals: {
    title: '目标设定',
    icon: '🎯',
    items: [
      {
        id: 1,
        name: '每日热量目标',
        desc: '1800 kcal/天',
        icon: '🔥',
        current: 1450,
        target: 1800,
        unit: 'kcal',
        progress: 81
      },
      {
        id: 2,
        name: '每日步数',
        desc: '10000 步/天',
        icon: '👣',
        current: 8500,
        target: 10000,
        unit: '步',
        progress: 85
      },
      {
        id: 3,
        name: '每日饮水量',
        desc: '2000 ml/天',
        icon: '💧',
        current: 1500,
        target: 2000,
        unit: 'ml',
        progress: 75
      },
      {
        id: 4,
        name: '每周运动',
        desc: '3 次/周',
        icon: '🏃',
        current: 2,
        target: 3,
        unit: '次',
        progress: 67
      }
    ],
    emptyText: '还没有设定目标',
    emptyIcon: '🎯'
  },
  
  // ✅ 添加这个 - 我的成就页面
  achievements: {
    title: '我的成就',
    icon: '🏆',
    items: [
      {
        id: 1,
        name: '饮食达人',
        desc: '连续记录7天饮食',
        icon: '🥇',
        earned: true,
        date: '2024-01-25',
        points: 50
      },
      {
        id: 2,
        name: '健康先锋',
        desc: '完成10个健康目标',
        icon: '🥈',
        earned: true,
        date: '2024-01-20',
        points: 100
      },
      {
        id: 3,
        name: '营养专家',
        desc: '分析50种食物营养',
        icon: '🥉',
        earned: false,
        points: 200
      },
      {
        id: 4,
        name: '运动健将',
        desc: '完成30次运动记录',
        icon: '💪',
        earned: true,
        date: '2024-01-15',
        points: 75
      },
      {
        id: 5,
        name: '目标大师',
        desc: '连续30天达成目标',
        icon: '🎯',
        earned: false,
        points: 150
      },
      {
        id: 6,
        name: '收藏家',
        desc: '收藏50个食谱',
        icon: '❤️',
        earned: false,
        points: 120
      }
    ],
    emptyText: '还没有获得成就',
    emptyIcon: '🏆'
  },
    settings: {
      title: '设置',
      icon: '⚙️',
      items: [
        {
          id: 1,
          name: '消息通知',
          desc: '接收饮食提醒和更新',
          type: 'switch',
          value: true,
          category: '通知'
        },
        {
          id: 2,
          name: '深色模式',
          desc: '切换界面主题',
          type: 'switch',
          value: false,
          category: '显示'
        },
        {
          id: 3,
          name: '自动保存',
          desc: '自动保存饮食记录',
          type: 'switch',
          value: true,
          category: '数据'
        },
        {
          id: 4,
          name: '数据备份',
          desc: '备份数据到云端',
          type: 'button',
          action: 'backup',
          category: '数据'
        },
        {
          id: 5,
          name: '清除缓存',
          desc: '清除本地缓存数据',
          type: 'button',
          action: 'clear',
          category: '数据'
        },
        {
          id: 6,
          name: '隐私设置',
          desc: '管理隐私权限',
          type: 'link',
          action: 'privacy',
          category: '账户'
        },
        {
          id: 7,
          name: '关于应用',
          desc: '版本信息和说明',
          type: 'link',
          action: 'about',
          category: '关于'
        },
        // ✅ 新增数据管理项
        {
          id: 8,
          name: '数据管理',
          desc: '备份、恢复或重置数据',
          type: 'link',
          action: 'backup',
          category: '数据'
        }
      ],
      emptyText: '暂无设置项',
      emptyIcon: '🔧'
    },
    help: {
      title: '帮助与反馈',
      icon: '❓',
      categories: [
        {
          name: '常见问题',
          items: [
            { id: 1, question: '如何添加饮食记录？', answer: '在手账页面点击"记录一餐"按钮' },
            { id: 2, question: '如何收藏食谱？', answer: '在食谱详情页点击爱心图标' },
            { id: 3, question: '如何设置健康目标？', answer: '在个人中心点击"目标设定"' }
          ]
        },
        {
          name: '使用教程',
          items: [
            { id: 4, title: '新手指南', desc: '快速上手教程' },
            { id: 5, title: '营养分析', desc: '如何查看营养报告' },
            { id: 6, title: '目标管理', desc: '设置和追踪健康目标' }
          ]
        },
        {
          name: '联系我们',
          items: [
            { id: 7, type: 'email', value: 'support@healthydiet.com' },
            { id: 8, type: 'website', value: 'www.healthydiet.com' },
            { id: 9, type: 'feedback', value: '意见反馈' }
          ]
        }
      ],
      appInfo: {
        version: '1.0.0',
        updateDate: '2024-01-25',
        privacyPolicy: 'https://www.healthydiet.com/privacy'
      },
      emptyText: '暂无帮助内容',
      emptyIcon: '💡'
    }
    // ... 其他页面数据（history, achievements, goals）保持不变
  }), []);

  // 加载动态数据
  useEffect(() => {
    const loadDynamicData = () => {
      setLoading(true);
      let data = pageData[pageType] || pageData.collections;

      // 连接到 AppData
      switch (pageType) {
        case 'collections':
          const favorites = AppData.getFavorites();
          if (favorites && favorites.length > 0) {
            data.items = favorites.map((id, index) => ({
              id: id,
              name: `食谱 #${id}`,
              desc: '点击查看详情',
              icon: '🍽️',
              category: '收藏',
              savedDate: new Date().toISOString().split('T')[0],
              recipeId: id
            }));
          }
          break;
          case 'history': // ✅ 添加历史记录数据处理
        const records = AppData.getDietRecords();
        if (records && records.length > 0) {
          data.items = records.map((record, index) => ({
            id: record.id || index + 1,
            name: record.name || `饮食记录 ${index + 1}`,
            desc: `${record.date || new Date().toISOString().split('T')[0]} · ${record.calories || 0} kcal`,
            icon: record.icon || '🍽️',
            category: record.mealType || '餐食',
            date: record.date,
            calories: record.calories,
            recipeId: record.recipeId
          }));
        }
        break;
      
      case 'goals': // ✅ 添加目标数据处理
        const goals = AppData.getGoals();
        if (goals && Object.keys(goals).length > 0) {
          // 如果有存储的目标数据，更新显示
          data.items = data.items.map(item => {
            const goalKey = item.name.includes('热量') ? 'calories' :
                           item.name.includes('步数') ? 'steps' :
                           item.name.includes('饮水') ? 'water' :
                           item.name.includes('运动') ? 'exercise' : null;
            if (goalKey && goals[goalKey] !== undefined) {
              const goal = goals[goalKey];
              return {
                ...item,
                current: goal.current || item.current,
                target: goal.target || item.target,
                progress: goal.current && goal.target ? 
                          Math.round((goal.current / goal.target) * 100) : item.progress
              };
            }
            return item;
          });
        }
        break;
      
      case 'achievements': // ✅ 添加成就数据处理
        const achievements = AppData.getAchievements();
        if (achievements && achievements.earned && achievements.earned.length > 0) {
          // 更新已获得的成就状态
          data.items = data.items.map(item => ({
            ...item,
            earned: achievements.earned.includes(item.id) || item.earned
          }));
        }
        break;
        case 'settings':
          const settings = AppData.getSettings();
          data.items = data.items.map(item => {
            if (item.type === 'switch') {
              const settingKey = item.name.includes('通知') ? 'notifications' :
                                item.name.includes('深色') ? 'darkMode' :
                                item.name.includes('自动') ? 'autoSave' : null;
              if (settingKey && settings[settingKey] !== undefined) {
                return { ...item, value: settings[settingKey] };
              }
            }
            return item;
          });
          break;
        default:
          break;
      }

      setDynamicData(data);
      setLoading(false);
    };

    loadDynamicData();
  }, [pageType, pageData]);

  // 处理设置切换
  const handleSettingToggle = (settingName, newValue) => {
    if (pageType === 'settings') {
      const settingKey = settingName.includes('通知') ? 'notifications' :
                        settingName.includes('深色') ? 'darkMode' :
                        settingName.includes('自动') ? 'autoSave' : null;
      if (settingKey) {
        AppData.updateSettings({ [settingKey]: newValue });
        setDynamicData(prev => ({
          ...prev,
          items: prev.items.map(item =>
            item.name === settingName ? { ...item, value: newValue } : item
          )
        }));
      }
    }
  };

  // 使用动态数据或回退到静态数据
  const currentData = dynamicData || pageData[pageType] || pageData.collections;

  return (
    <div className="sub-page">
      {/* 顶部导航 */}
      <header className="sub-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ←
        </button>
        <div className="header-title">
          <span className="header-icon">{currentData.icon}</span>
          <h1>{currentData.title}</h1>
        </div>
        <div className="header-placeholder"></div>
      </header>

      {/* 内容区域 */}
      <div className="sub-content">
        {loading ? (
          <div className="loading-spinner">加载中...</div>
        ) : pageType === 'help' ? (
          // 帮助页面特殊渲染
          <div className="help-content">
            {currentData.categories?.map((category, index) => (
              <div key={index} className="help-category">
                <h3>{category.name}</h3>
                <div className="help-items">
                  {category.items?.map(item => (
                    <div key={item.id} className="help-item">
                      <h4>{item.question || item.title || item.value}</h4>
                      {item.answer && <p>{item.answer}</p>}
                      {item.desc && <p>{item.desc}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
           ) : pageType === 'goals' ? ( // ✅ 添加目标页面特殊渲染
    <div className="goals-content">
      <div className="goals-list">
        {currentData.items && currentData.items.length > 0 ? (
          currentData.items.map(item => (
            <div key={item.id} className="goal-item">
              <div className="goal-header">
                <span className="goal-icon">{item.icon}</span>
                <div className="goal-info">
                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>
                </div>
                <div className="goal-progress">
                  <span className="progress-text">{item.progress || 0}%</span>
                </div>
              </div>
              <div className="goal-progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${item.progress || 0}%` }}
                ></div>
              </div>
              <div className="goal-values">
                <span>当前: {item.current || 0}{item.unit}</span>
                <span>目标: {item.target || 0}{item.unit}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <span className="empty-icon">{currentData.emptyIcon || '🎯'}</span>
            <p className="empty-text">{currentData.emptyText || '还没有设定目标'}</p>
          </div>
        )}
      </div>
    </div>
  ) : pageType === 'achievements' ? ( // ✅ 添加成就页面特殊渲染
    <div className="achievements-content">
      <div className="achievements-grid">
        {currentData.items && currentData.items.length > 0 ? (
          currentData.items.map(item => (
            <div key={item.id} className={`achievement-item ${item.earned ? 'earned' : 'locked'}`}>
              <div className="achievement-icon">
                {item.icon}
                {item.earned ? (
                  <span className="achievement-badge">✅</span>
                ) : (
                  <span className="achievement-badge">🔒</span>
                )}
              </div>
              <div className="achievement-info">
                <h4>{item.name}</h4>
                <p>{item.desc}</p>
                {item.earned && item.date && (
                  <p className="achievement-date">获得于: {item.date}</p>
                )}
                <span className="achievement-points">+{item.points || 0} 积分</span>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <span className="empty-icon">{currentData.emptyIcon || '🏆'}</span>
            <p className="empty-text">{currentData.emptyText || '还没有获得成就'}</p>
          </div>
        )}
      </div>
    </div>
        ) : (
          // 其他页面通用渲染
          <div className="content-list">
            {currentData.items && currentData.items.length > 0 ? (
              currentData.items.map(item => (
                <div key={item.id} className="list-item">
                  <div className="item-icon">
                    {item.icon}
                  </div>
                  <div className="item-content">
                    <h4>{item.name}</h4>
                    <p>{item.desc}</p>
                    
                    {/* 设置页面的开关 */}
                    {pageType === 'settings' && item.type === 'switch' && (
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={item.value || false}
                          onChange={(e) => handleSettingToggle(item.name, e.target.checked)}
                        />
                        <span className="slider"></span>
                      </label>
                    )}
                  </div>
                  <div className="item-action">
                    {item.action === 'backup' ? (
                      <span
                        className="item-arrow"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/backup'); // ✅ 直接使用 navigate，不调用未定义的函数
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        → 管理
                      </span>
                    ) : item.earned !== undefined ? (
                      <span className="achievement-status">
                        {item.earned ? '✅' : '🔒'}
                      </span>
                    ) : (
                      <span className="item-arrow">→</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <span className="empty-icon">{currentData.emptyIcon || '📄'}</span>
                <p className="empty-text">{currentData.emptyText || '暂无数据'}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubPage;