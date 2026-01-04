// src/pages/FoodLibraryPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FoodLibraryPage.css';

// 导入统一数据（如果你的数据文件存在）
// import { allRecipes } from '../data/recipes';

const FoodLibraryPage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // ========== 点击事件处理函数 ==========
  
  // 1. 加入手账按钮
  const handleAddToRecord = (recipeId, recipeName) => {
    alert(`✅ 已将 "${recipeName}" 加入今日手账！\n可以在"手账"页面查看详情`);
    navigate('/diary', {
      state: {
        recipeId: recipeId,
        recipeName: recipeName,
        action: 'addRecipe'
      }
    });
  };

  // 2. 查看详情按钮
  const handleViewDetails = (recipeId, recipeName) => {
    navigate(`/recipe/${recipeId}`, {
      state: {
        recipeId: recipeId,
        recipeName: recipeName
      }
    });
  };

  // 3. 收藏按钮
  const handleSaveRecipe = (recipeId, recipeName) => {
    alert(`❤️ 已收藏食谱：${recipeName}\n你可以在"我的收藏"中查看`);
  };

  // 4. 分类筛选
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  // 5. 搜索处理
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  // ========== 48个食谱数据 ==========
  const foodItems = [
    // 早餐类 (1-12)
    { id: 1, name: '豆浆油条', calories: 350, protein: 12, time: '10分钟', category: '早餐', tags: ['中式', '传统'], color: '#FFECB3' },
    { id: 2, name: '燕麦牛奶粥', calories: 280, protein: 15, time: '5分钟', category: '早餐', tags: ['快手', '健康'], color: '#FFF9C4' },
    { id: 3, name: '鸡蛋三明治', calories: 320, protein: 18, time: '8分钟', category: '早餐', tags: ['西式', '饱腹'], color: '#C8E6C9' },
    { id: 4, name: '小米粥', calories: 120, protein: 4, time: '20分钟', category: '早餐', tags: ['养胃', '中式'], color: '#FFCCBC' },
    { id: 5, name: '全麦吐司配果酱', calories: 180, protein: 6, time: '3分钟', category: '早餐', tags: ['快手', '简单'], color: '#E1BEE7' },
    { id: 6, name: '蔬菜鸡蛋饼', calories: 250, protein: 14, time: '12分钟', category: '早餐', tags: ['营养', '中式'], color: '#B3E5FC' },
    { id: 7, name: '水果酸奶碗', calories: 220, protein: 10, time: '5分钟', category: '早餐', tags: ['水果', '健康'], color: '#D7CCC8' },
    { id: 8, name: '汤面', calories: 380, protein: 16, time: '15分钟', category: '早餐', tags: ['中式', '汤面'], color: '#F8BBD0' },
    { id: 9, name: '煎饺', calories: 420, protein: 22, time: '12分钟', category: '早餐', tags: ['中式', '煎炸'], color: '#DCEDC8' },
    { id: 10, name: '牛奶麦片', calories: 200, protein: 8, time: '3分钟', category: '早餐', tags: ['快手', '简单'], color: '#FFECB3' },
    { id: 11, name: '培根煎蛋', calories: 310, protein: 20, time: '10分钟', category: '早餐', tags: ['西式', '高蛋白'], color: '#FFF9C4' },
    { id: 12, name: '豆浆包子', calories: 280, protein: 11, time: '8分钟', category: '早餐', tags: ['中式', '传统'], color: '#C8E6C9' },

    // 午餐类 (13-24)
    { id: 13, name: '香煎鸡胸肉套餐', calories: 450, protein: 35, time: '25分钟', category: '健身餐', tags: ['高蛋白', '低脂'], color: '#B3E5FC' },
    { id: 14, name: '蔬菜沙拉', calories: 180, protein: 8, time: '15分钟', category: '轻食', tags: ['低卡', '素食'], color: '#C8E6C9' },
    { id: 15, name: '牛肉意面', calories: 520, protein: 28, time: '30分钟', category: '主食', tags: ['西式', '饱腹'], color: '#F8BBD0' },
    { id: 16, name: '红烧肉', calories: 680, protein: 22, time: '45分钟', category: '中式', tags: ['家常', '下饭'], color: '#FFCCBC' },
    { id: 17, name: '糖醋里脊', calories: 480, protein: 26, time: '35分钟', category: '中式', tags: ['酸甜', '炸物'], color: '#E1BEE7' },
    { id: 18, name: '三文鱼饭', calories: 420, protein: 30, time: '20分钟', category: '健康餐', tags: ['高蛋白', '鱼'], color: '#B3E5FC' },
    { id: 19, name: '麻婆豆腐', calories: 320, protein: 18, time: '25分钟', category: '中式', tags: ['麻辣', '下饭'], color: '#FFECB3' },
    { id: 20, name: '披萨', calories: 650, protein: 24, time: '40分钟', category: '西式', tags: ['芝士', '烤制'], color: '#DCEDC8' },
    { id: 21, name: '炒饭', calories: 480, protein: 16, time: '20分钟', category: '主食', tags: ['快手', '剩饭'], color: '#FFF9C4' },
    { id: 22, name: '炖牛肉', calories: 520, protein: 34, time: '50分钟', category: '中式', tags: ['炖菜', '营养'], color: '#F8BBD0' },
    { id: 23, name: '寿司', calories: 380, protein: 14, time: '30分钟', category: '日式', tags: ['海鲜', '米饭'], color: '#E1BEE7' },
    { id: 24, name: '咖喱鸡饭', calories: 520, protein: 28, time: '35分钟', category: '亚洲', tags: ['咖喱', '下饭'], color: '#FFCCBC' },

    // 晚餐类 (25-36)
    { id: 25, name: '烤鸡胸肉沙拉', calories: 380, protein: 32, time: '20分钟', category: '健身餐', tags: ['低脂', '高蛋白'], color: '#B3E5FC' },
    { id: 26, name: '蒸鱼', calories: 280, protein: 26, time: '25分钟', category: '中式', tags: ['清淡', '健康'], color: '#C8E6C9' },
    { id: 27, name: '意大利面', calories: 480, protein: 18, time: '30分钟', category: '西式', tags: ['意面', '番茄'], color: '#F8BBD0' },
    { id: 28, name: '水煮鱼', calories: 520, protein: 32, time: '35分钟', category: '中式', tags: ['麻辣', '鱼'], color: '#FFCCBC' },
    { id: 29, name: '烤肉拌饭', calories: 620, protein: 28, time: '25分钟', category: '韩式', tags: ['烤肉', '拌饭'], color: '#E1BEE7' },
    { id: 30, name: '酸菜鱼', calories: 480, protein: 30, time: '30分钟', category: '中式', tags: ['酸辣', '鱼'], color: '#B3E5FC' },
    { id: 31, name: '牛排', calories: 550, protein: 40, time: '20分钟', category: '西式', tags: ['牛肉', '高蛋白'], color: '#FFECB3' },
    { id: 32, name: '炒青菜', calories: 120, protein: 6, time: '10分钟', category: '素食', tags: ['蔬菜', '清淡'], color: '#DCEDC8' },
    { id: 33, name: '火锅', calories: 680, protein: 36, time: '60分钟', category: '中式', tags: ['多人', '丰富'], color: '#FFF9C4' },
    { id: 34, name: '汤饺', calories: 420, protein: 20, time: '25分钟', category: '中式', tags: ['汤面', '饺子'], color: '#F8BBD0' },
    { id: 35, name: '烤蔬菜', calories: 220, protein: 8, time: '25分钟', category: '素食', tags: ['烤制', '健康'], color: '#E1BEE7' },
    { id: 36, name: '海鲜饭', calories: 520, protein: 32, time: '40分钟', category: '西式', tags: ['海鲜', '米饭'], color: '#FFCCBC' },

    // 甜点/小吃类 (37-48)
    { id: 37, name: '水果沙拉', calories: 150, protein: 2, time: '10分钟', category: '甜点', tags: ['水果', '健康'], color: '#B3E5FC' },
    { id: 38, name: '巧克力蛋糕', calories: 420, protein: 6, time: '45分钟', category: '甜点', tags: ['巧克力', '蛋糕'], color: '#D7CCC8' },
    { id: 39, name: '酸奶冰淇淋', calories: 180, protein: 8, time: '5分钟', category: '甜点', tags: ['冰凉', '健康'], color: '#C8E6C9' },
    { id: 40, name: '布丁', calories: 220, protein: 10, time: '30分钟', category: '甜点', tags: ['奶香', '顺滑'], color: '#F8BBD0' },
    { id: 41, name: '炸鸡翅', calories: 480, protein: 28, time: '25分钟', category: '小吃', tags: ['炸物', '鸡肉'], color: '#FFECB3' },
    { id: 42, name: '薯条', calories: 320, protein: 4, time: '20分钟', category: '小吃', tags: ['土豆', '炸物'], color: '#FFF9C4' },
    { id: 43, name: '奶茶', calories: 280, protein: 6, time: '10分钟', category: '饮品', tags: ['奶茶', '甜'], color: '#E1BEE7' },
    { id: 44, name: '果汁', calories: 120, protein: 2, time: '5分钟', category: '饮品', tags: ['水果', '健康'], color: '#B3E5FC' },
    { id: 45, name: '饼干', calories: 180, protein: 3, time: '30分钟', category: '甜点', tags: ['烘焙', '零食'], color: '#FFCCBC' },
    { id: 46, name: '爆米花', calories: 280, protein: 4, time: '15分钟', category: '小吃', tags: ['看电影', '零食'], color: '#DCEDC8' },
    { id: 47, name: '沙拉卷', calories: 220, protein: 12, time: '15分钟', category: '轻食', tags: ['蔬菜', '健康'], color: '#C8E6C9' },
    { id: 48, name: '水果拼盘', calories: 160, protein: 3, time: '10分钟', category: '甜点', tags: ['水果', '新鲜'], color: '#F8BBD0' }
  ];

  // ========== 数据过滤逻辑 ==========
  
  // 获取所有分类
  const allCategories = ['all', ...new Set(foodItems.map(item => item.category))];
  
  // 根据分类和搜索词过滤
  const filteredItems = foodItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
    
    return matchesCategory && matchesSearch;
  });

  // 获取分类计数
  const getCategoryCount = (category) => {
    if (category === 'all') return foodItems.length;
    return foodItems.filter(item => item.category === category).length;
  };

  return (
    <div className="food-library-page">
      {/* 页面标题 */}
      <header className="food-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 返回
        </button>
        <div className="header-content">
          <h1 className="page-title">食库</h1>
          <p className="page-subtitle">发现健康美味，记录每一餐</p>
        </div>
        <div className="header-stats">
          <span className="stats-badge">📚 {foodItems.length} 个食谱</span>
        </div>
      </header>

      {/* 搜索框 */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 搜索食谱名称或标签..."
          value={searchQuery}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      {/* 分类筛选 */}
      <div className="categories-section">
        <h3 className="section-title">分类筛选</h3>
        <div className="categories-list">
          {allCategories.map(category => {
            const displayName = category === 'all' ? '全部' : category;
            const count = getCategoryCount(category);
            
            return (
              <button
                key={category}
                className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category)}
              >
                <span className="category-name">{displayName}</span>
                <span className="category-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 搜索结果信息 */}
      <div className="results-info">
        <span className="results-count">
          {filteredItems.length} 个食谱
          {searchQuery && `（搜索："${searchQuery}"）`}
          {activeCategory !== 'all' && `（分类："${activeCategory}"）`}
        </span>
        {searchQuery && (
          <button 
            className="clear-search-btn"
            onClick={() => setSearchQuery('')}
          >
            清除搜索
          </button>
        )}
      </div>

      {/* 食谱列表 */}
      <div className="food-list-section">
        <div className="food-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="food-card">
              {/* 卡片头部 */}
              <div 
                className="card-header" 
                style={{ backgroundColor: item.color }}
              >
                <div className="card-badge">
                  <span className="badge-text">{item.category}</span>
                </div>
                <div className="card-icons">
                  <span className="time-icon">⏱️ {item.time}</span>
                  <span className="rating-icon">⭐ 4.8</span>
                </div>
              </div>

              {/* 卡片内容 */}
              <div className="card-content">
                <h3 className="food-name">{item.name}</h3>
                
                {/* 营养信息 */}
                <div className="nutrition-info">
                  <div className="nutrition-item">
                    <span className="nutrition-icon">🔥</span>
                    <div className="nutrition-details">
                      <span className="nutrition-label">热量</span>
                      <span className="nutrition-value">{item.calories} kcal</span>
                    </div>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-icon">💪</span>
                    <div className="nutrition-details">
                      <span className="nutrition-label">蛋白质</span>
                      <span className="nutrition-value">{item.protein} g</span>
                    </div>
                  </div>
                </div>

                {/* 标签 */}
                <div className="food-tags">
                  {item.tags && item.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>

                {/* 操作按钮 */}
                <div className="card-actions">
                  <button
                    className="action-btn save-btn"
                    onClick={() => handleSaveRecipe(item.id, item.name)}
                  >
                    <span className="btn-icon">❤️</span>
                    <span className="btn-text">收藏</span>
                  </button>
                  
                  <button
                    className="action-btn add-btn"
                    onClick={() => handleAddToRecord(item.id, item.name)}
                  >
                    <span className="btn-icon">📒</span>
                    <span className="btn-text">加入手账</span>
                  </button>
                  
                  <button
                    className="action-btn detail-btn"
                    onClick={() => handleViewDetails(item.id, item.name)}
                  >
                    <span className="btn-icon">👁️</span>
                    <span className="btn-text">详情</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 空状态提示 */}
        {filteredItems.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🍽️</div>
            <h4>没有找到相关食谱</h4>
            <p>换个关键词试试，或者查看全部食谱</p>
            <div className="empty-actions">
              <button 
                className="reset-btn"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
              >
                查看全部食谱
              </button>
              <button 
                className="reset-btn secondary"
                onClick={() => setSearchQuery('')}
              >
                清除搜索
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodLibraryPage;