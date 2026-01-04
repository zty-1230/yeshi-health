// src/pages/HomePage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { allRecipes, categories } from '../data/recipes'; // 确保路径正确
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');

  // ========== 导航函数 ==========
  
  const handleRecordMeal = () => {
    alert('开始记录一餐！');
    navigate('/diary');
  };

  const handleWaterCheck = () => {
    alert('💧 喝水打卡成功！');
    navigate('/diary');
  };

  const handleNutritionAnalysis = () => {
    alert('📊 查看营养分析！');
    navigate('/diary', { state: { showAnalysis: true } });
  };

  const handleSaveRecipe = (recipeId, recipeName) => {
    alert(`❤️ 已收藏食谱：${recipeName}`);
  };

  const handleAddToRecord = (recipeId, recipeName, e) => {
    if (e) e.stopPropagation();
    alert(`✅ 已将 "${recipeName}" 加入今日手账！`);
    navigate('/diary', {
      state: {
        recipeId: recipeId,
        recipeName: recipeName,
        action: 'addRecipe'
      }
    });
  };

  const handleViewMoreRecipes = () => {
    navigate('/Library');
  };

  const handleRecipeClick = (recipeId, recipeName) => {
    navigate(`/recipe/${recipeId}`, {
      state: {
        recipeId: recipeId,
        recipeName: recipeName
      }
    });
  };

  // ========== 数据处理 ==========
  
  // 使用统一数据 - 首页展示前12个作为精选
  const featuredRecipes = allRecipes ? allRecipes.slice(0, 12) : [];
  
  // 正确的筛选逻辑
  const getFilteredRecipes = () => {
    if (activeCategory === 'all') {
      return featuredRecipes;
    }
    
    // 根据分类筛选
    return featuredRecipes.filter(recipe => {
      if (recipe.category === activeCategory) {
        return true;
      }
      
      // 特殊分类基于标签
      if (activeCategory === 'quick' && recipe.tags && recipe.tags.includes('快手')) {
        return true;
      }
      if (activeCategory === 'fitness' && recipe.tags && recipe.tags.includes('健身')) {
        return true;
      }
      if (activeCategory === 'dessert' && recipe.tags && recipe.tags.includes('甜点')) {
        return true;
      }
      return false;
    });
  };

  const filteredRecipes = getFilteredRecipes();
  
  // 首页只显示前4个分类
  const homeCategories = categories ? categories.slice(0, 4) : [];
  
  // 获取当前时间
  const currentHour = new Date().getHours();
  let timeGreeting = '';
  if (currentHour < 12) {
    timeGreeting = '上午';
  } else if (currentHour < 18) {
    timeGreeting = '下午';
  } else {
    timeGreeting = '晚上';
  }

  return (
    <div className="home-page">
      {/* 顶部渐变背景 */}
      <div className="top-gradient"></div>

      {/* 顶部欢迎区 */}
      <header className="home-header">
        <div className="header-content">
          <div className="welcome-text">
            <div className="date-display">
              <span className="date">{new Date().getDate()}</span>
              <div className="date-info">
                <span className="month-year">{new Date().getMonth() + 1}月 {new Date().getFullYear()}</span>
                <span className="weekday">
                  {['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][new Date().getDay()]}
                </span>
              </div>
            </div>
            <h1 className="greeting">
              <span className="time-greeting">{timeGreeting}好，</span>
              <span className="highlight">美食家</span>！
            </h1>
            <p className="subtitle">今天也要好好吃饭哦 🌱</p>
          </div>
          <div className="user-avatar">
            <div className="avatar-circle">
              <span className="avatar-text">🍃</span>
            </div>
          </div>
        </div>
      </header>

      {/* 今日目标卡片 */}
      <div className="goals-card glass-card enhanced">
        <div className="goals-header">
          <h2 className="goals-title">今日目标</h2>
          <div className="goals-progress">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '75%' }}></div>
            </div>
            <span className="progress-text">75% 完成</span>
          </div>
        </div>
        
        <div className="goals-grid">
          <div className="goal-item">
            <div className="goal-icon">🍎</div>
            <div className="goal-info">
              <span className="goal-name">蔬果摄入</span>
              <span className="goal-status completed">已完成</span>
            </div>
          </div>
          <div className="goal-item">
            <div className="goal-icon">💧</div>
            <div className="goal-info">
              <span className="goal-name">饮水目标</span>
              <span className="goal-status in-progress">进行中</span>
            </div>
          </div>
          <div className="goal-item">
            <div className="goal-icon">⚡</div>
            <div className="goal-info">
              <span className="goal-name">运动打卡</span>
              <span className="goal-status pending">待完成</span>
            </div>
          </div>
        </div>

        {/* 快速操作按钮 */}
        <div className="quick-actions">
          <button className="quick-btn record-btn" onClick={handleRecordMeal}>
            <span className="btn-icon">📝</span>
            <span className="btn-text">记录一餐</span>
          </button>
          <button className="quick-btn water-btn" onClick={handleWaterCheck}>
            <span className="btn-icon">💧</span>
            <span className="btn-text">喝水打卡</span>
          </button>
          <button className="quick-btn analyze-btn" onClick={handleNutritionAnalysis}>
            <span className="btn-icon">📊</span>
            <span className="btn-text">营养分析</span>
          </button>
        </div>

        {/* 鼓励语 */}
        <div className="encouragement">
          <span className="encourage-icon">🌟</span>
          <span className="encourage-text">继续保持！今日目标完成度良好</span>
          <span className="encourage-subtext">热量摄入合理，蛋白质充足</span>
        </div>

        {/* 背景装饰元素 */}
        <div className="card-background">
          <div className="bg-leaf bg-leaf-1">🍃</div>
          <div className="bg-leaf bg-leaf-2">🌿</div>
          <div className="bg-leaf bg-leaf-3">🍀</div>
        </div>
      </div>

      {/* 分类筛选 */}
      <div className="categories-section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-icon">📂</span> 食谱分类
          </h2>
          <span className="section-count">食库共{allRecipes ? allRecipes.length : 0}个食谱</span>
        </div>
        
        <div className="categories-list">
          {homeCategories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-name">{category.name}</span>
              <span className="category-count">{category.count}个</span>
            </button>
          ))}
        </div>
        
        <div className="category-hint">
          <span className="hint-icon">💡</span>
          <span className="hint-text">
            首页展示精选推荐，点击"食库"查看全部{allRecipes ? allRecipes.length : 0}个食谱
          </span>
        </div>
      </div>

      {/* 今日推荐食谱 */}
      <div className="recipes-section">
        <div className="section-header">
          <div className="title-group">
            <h2 className="section-title">今日推荐食谱</h2>
            <span className="recipes-badge">精选{filteredRecipes.length}个</span>
            <span className="title-badge">NEW</span>
          </div>
          <div className="section-actions">
            <p className="section-subtitle">食库共{allRecipes ? allRecipes.length : 0}个食谱</p>
          </div>
        </div>
        
        <div className="recipes-container">
          {filteredRecipes.map(recipe => (
            <div
              key={recipe.id}
              className="recipe-card"
              onClick={() => handleRecipeClick(recipe.id, recipe.name)}
            >
              <div className="recipe-image" style={{ backgroundColor: recipe.color || '#FFECB3' }}>
                <div className="recipe-icon">{recipe.icon || '🍽️'}</div>
                <div className="recipe-badge">{recipe.tags ? recipe.tags[0] : '推荐'}</div>
                <div className="recipe-rating">
                  <span className="rating-star">⭐</span>
                  <span className="rating-value">{recipe.rating || 4.8}</span>
                </div>
              </div>
              
              <div className="recipe-content">
                <h3 className="recipe-name">{recipe.name}</h3>
                
                <div className="recipe-meta">
                  <div className="meta-item">
                    <span className="meta-icon">⏱️</span>
                    <span className="meta-text">{recipe.time || '15分钟'}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">📊</span>
                    <span className="meta-text">{recipe.difficulty || '简单'}</span>
                  </div>
                </div>
                
                <div className="recipe-nutrition">
                  <div className="nutrition-item">
                    <div className="nutrition-label">热量</div>
                    <div className="nutrition-value calorie">{recipe.calories || 300} kcal</div>
                  </div>
                  <div className="nutrition-item">
                    <div className="nutrition-label">蛋白质</div>
                    <div className="nutrition-value protein">{recipe.protein || 15} g</div>
                  </div>
                </div>
                
                <div className="recipe-actions">
                  <button
                    className="save-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSaveRecipe(recipe.id, recipe.name);
                    }}
                  >
                    <span className="save-icon">❤️</span>
                    <span className="save-text">收藏</span>
                  </button>
                  
                  <button
                    className="add-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToRecord(recipe.id, recipe.name, e);
                    }}
                  >
                    <span className="add-icon">+</span>
                    <span className="add-text">加入手账</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* 添加查看全部链接 */}
        <div className="view-all-container">
          <div className="view-all-link" onClick={handleViewMoreRecipes}>
            查看食库全部{allRecipes ? allRecipes.length : 0}个食谱
            <span className="arrow-icon">→</span>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <div className="indicator-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <div className="indicator-text">
            <span className="indicator-icon">👇</span>
            <span>继续滑动发现更多</span>
          </div>
        </div>
      </div>

      {/* 今日小贴士 */}
      <div className="daily-tip glass-card">
        <div className="tip-header">
          <div className="tip-icon-wrapper">
            <span className="tip-icon">💡</span>
          </div>
          <div className="tip-title-content">
            <h3 className="tip-title">健康小贴士</h3>
            <span className="tip-time">每日更新</span>
          </div>
        </div>
        
        <div className="tip-content">
          <p className="tip-text">
            研究发现，将餐盘分成四份：1/2蔬菜、1/4蛋白质、1/4碳水化合物，是最健康的饮食搭配方式。
          </p>
        </div>
        
        <button className="tip-more-btn" onClick={() => alert('📚 跳转到营养知识页面')}>
          了解更多营养知识
          <span className="arrow-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default HomePage;