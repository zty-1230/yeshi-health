// src/pages/RecipeDetailPage.js
import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './RecipeDetailPage.css';
// 模拟完整的食谱数据
const recipeDatabase = {
  1: {
    id: 1,
    name: '香煎鸡胸肉套餐',
    description: '高蛋白低脂的健身餐，搭配蔬菜和糙米饭，营养均衡',
    rating: 4.8,
    difficulty: '简单',
    cookTime: '25分钟',
    prepTime: '10分钟',
    totalTime: '35分钟',
    servings: '2人份',
    calories: 450,
    protein: 35,
    carbs: 40,
    fat: 12,
    tags: ['健身餐', '高蛋白', '低脂', '快手'],
    category: '健身餐',
    tips: [
      '鸡胸肉可以提前用调料腌制过夜，更入味',
      '使用不粘锅可以减少用油量',
      '搭配柠檬汁可以提升口感'
    ],
    ingredients: [
      { name: '鸡胸肉', amount: '200g', note: '去筋膜' },
      { name: '橄榄油', amount: '1汤匙', note: '约15ml' },
      { name: '大蒜', amount: '2瓣', note: '切片' },
      { name: '黑胡椒', amount: '适量', note: '现磨' },
      { name: '海盐', amount: '适量', note: '' },
      { name: '柠檬', amount: '半个', note: '挤汁用' },
      { name: '西兰花', amount: '150g', note: '切小朵' },
      { name: '糙米饭', amount: '1碗', note: '约150g' },
      { name: '圣女果', amount: '6个', note: '对半切' }
    ],
    steps: [
      {
        step: 1,
        title: '准备食材',
        description: '鸡胸肉洗净，用厨房纸吸干水分。两面均匀撒上海盐和黑胡椒。大蒜切片，西兰花切小朵。'
      },
      {
        step: 2,
        title: '腌制鸡肉',
        description: '将鸡胸肉放入碗中，加入橄榄油、大蒜片，轻轻按摩使调料均匀。腌制10分钟。'
      },
      {
        step: 3,
        title: '煎制鸡肉',
        description: '锅中加入少许橄榄油，中火加热。放入鸡胸肉，每面煎4-5分钟，直到金黄色。'
      },
      {
        step: 4,
        title: '焖煮',
        description: '转小火，盖上锅盖焖煮2-3分钟，确保鸡肉完全熟透。用牙签刺入没有血水流出即可。'
      },
      {
        step: 5,
        title: '准备配菜',
        description: '同时将西兰花放入沸水中焯烫2分钟，捞出过冷水保持翠绿。圣女果对半切。'
      },
      {
        step: 6,
        title: '摆盘',
        description: '将糙米饭盛入盘中，旁边摆上煎好的鸡胸肉、西兰花和圣女果。淋上柠檬汁即可。'
      }
    ],
    nutrition: {
      calories: 450,
      protein: 35,
      carbs: 40,
      fat: 12,
      fiber: 8,
      sugar: 6
    }
  },
  2: {
    id: 2,
    name: '豆浆油条',
    description: '经典中式早餐，豆浆醇香，油条酥脆',
    rating: 4.5,
    difficulty: '中等',
    cookTime: '10分钟',
    prepTime: '2小时',
    totalTime: '2小时10分钟',
    servings: '2人份',
    calories: 350,
    protein: 12,
    carbs: 45,
    fat: 15,
    tags: ['中式', '早餐', '传统'],
    category: '早餐',
    tips: [
      '豆浆可以提前一晚浸泡黄豆',
      '油条面团要充分发酵',
      '现磨豆浆更香浓'
    ],
    ingredients: [
      { name: '黄豆', amount: '100g', note: '提前浸泡' },
      { name: '水', amount: '1000ml', note: '' },
      { name: '面粉', amount: '250g', note: '中筋' },
      { name: '酵母', amount: '3g', note: '' },
      { name: '小苏打', amount: '2g', note: '' },
      { name: '盐', amount: '5g', note: '' },
      { name: '糖', amount: '10g', note: '可选' },
      { name: '植物油', amount: '适量', note: '油炸用' }
    ],
    steps: [
      {
        step: 1,
        title: '制作豆浆',
        description: '将浸泡好的黄豆放入豆浆机，加入清水，选择豆浆模式。完成后过滤豆渣。'
      },
      {
        step: 2,
        title: '和面',
        description: '将面粉、酵母、小苏打、盐混合，加入温水揉成光滑面团。'
      },
      {
        step: 3,
        title: '发酵',
        description: '面团盖上湿布，室温发酵1-2小时，至两倍大。'
      },
      {
        step: 4,
        title: '整形',
        description: '将发酵好的面团擀成长方形，切成2cm宽的长条。两片叠在一起，用筷子在中间压一下。'
      },
      {
        step: 5,
        title: '油炸',
        description: '油温烧至180°C，放入油条生坯，快速翻动使其膨胀。炸至金黄色捞出沥油。'
      },
      {
        step: 6,
        title: '享用',
        description: '油条搭配热豆浆，可以加入少许白糖或盐调味。'
      }
    ],
    nutrition: {
      calories: 350,
      protein: 12,
      carbs: 45,
      fat: 15,
      fiber: 3,
      sugar: 8
    }
  }
  // 可以继续添加更多食谱...
};

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isSaved, setIsSaved] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('steps'); // 'ingredients' 或 'steps'
  
  // 获取传递的数据或从数据库获取
  const recipeData = location.state || {};
  const recipe = recipeDatabase[id] || {
    id: id,
    name: recipeData.recipeName || `食谱 ${id}`,
    description: '健康美味的食谱',
    rating: 4.8,
    difficulty: '简单',
    cookTime: '15分钟',
    calories: 320,
    protein: 18,
    ingredients: [
      { name: '食材1', amount: '适量', note: '' },
      { name: '食材2', amount: '适量', note: '' },
      { name: '食材3', amount: '适量', note: '' }
    ],
    steps: [
      { step: 1, title: '步骤1', description: '详细说明步骤1的操作方法' },
      { step: 2, title: '步骤2', description: '详细说明步骤2的操作方法' },
      { step: 3, title: '步骤3', description: '详细说明步骤3的操作方法' }
    ],
    nutrition: {
      calories: 320,
      protein: 18,
      carbs: 40,
      fat: 10
    }
  };

  // 如果没有对应食谱，显示404
  if (!id) {
  return (
    <div className="recipe-detail-page">
      <header className="recipe-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 返回
        </button>
      </header>
      <div className="recipe-not-found">
        <h2>请选择食谱</h2>
        <p>没有收到食谱ID</p>
        <button className="back-home-btn" onClick={() => navigate('/food')}>
          返回食库
        </button>
      </div>
    </div>
    );
  }

  const handleSaveRecipe = () => {
    setIsSaved(!isSaved);
    alert(isSaved ? '已取消收藏' : '❤️ 已收藏食谱！');
  };

  const handleAddToRecord = () => {
    setIsAdded(true);
    alert(`✅ 已将 ${recipe.name} 加入手账！`);
    
    navigate('/diary', {
      state: {
        recipeId: recipe.id,
        recipeName: recipe.name,
        action: 'addRecipe'
      }
    });
  };

  const handleShareRecipe = () => {
    alert('📤 分享功能开发中...');
  };

  return (
    <div className="recipe-detail-page">
      {/* 头部图片区域 */}
      <div className="recipe-hero">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ←
        </button>
        <div className="recipe-image">
          <div className="image-placeholder">
            <span className="food-emoji">🍗</span>
          </div>
        </div>
        <div className="recipe-badges">
          <span className="badge">{recipe.category}</span>
          <span className="badge">{recipe.difficulty}</span>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="recipe-content">
        {/* 基本信息 */}
        <div className="recipe-header-info">
          <h1 className="recipe-title">{recipe.name}</h1>
          <div className="recipe-rating">
            <div className="stars">★★★★☆</div>
            <span className="rating-value">{recipe.rating}</span>
          </div>
          <p className="recipe-description">{recipe.description}</p>
        </div>

        {/* 快速操作按钮 */}
        <div className="quick-actions">
          <button 
            className={`save-btn ${isSaved ? 'saved' : ''}`}
            onClick={handleSaveRecipe}
          >
            <span className="action-icon">{isSaved ? '❤️' : '🤍'}</span>
            <span className="action-text">{isSaved ? '已收藏' : '收藏'}</span>
          </button>
          
          <button 
            className={`add-btn ${isAdded ? 'added' : ''}`}
            onClick={handleAddToRecord}
          >
            <span className="action-icon">📒</span>
            <span className="action-text">{isAdded ? '已加入' : '加入手账'}</span>
          </button>
          
          <button className="cook-btn" onClick={() => alert('👩‍🍳 开始烹饪模式')}>
            <span className="action-icon">👨‍🍳</span>
            <span className="action-text">开始烹饪</span>
          </button>
        </div>

        {/* 营养信息卡片 */}
        <div className="nutrition-card">
          <h2 className="card-title">
            <span className="title-icon">📊</span>
            营养信息（每份）
          </h2>
          <div className="nutrition-grid">
            <div className="nutrition-item highlight">
              <span className="nutrient-name">热量</span>
              <span className="nutrient-value">{recipe.nutrition.calories} kcal</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrient-name">蛋白质</span>
              <span className="nutrient-value">{recipe.nutrition.protein} g</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrient-name">碳水</span>
              <span className="nutrient-value">{recipe.nutrition.carbs} g</span>
            </div>
            <div className="nutrition-item">
              <span className="nutrient-name">脂肪</span>
              <span className="nutrient-value">{recipe.nutrition.fat} g</span>
            </div>
          </div>
        </div>

        {/* 详情标签页 */}
        <div className="detail-tabs">
          <button 
            className={`tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
            onClick={() => setActiveTab('ingredients')}
          >
            <span className="tab-icon">🥬</span>
            食材清单
          </button>
          <button 
            className={`tab-btn ${activeTab === 'steps' ? 'active' : ''}`}
            onClick={() => setActiveTab('steps')}
          >
            <span className="tab-icon">👩‍🍳</span>
            制作步骤
          </button>
        </div>

        {/* 食材清单 */}
        {activeTab === 'ingredients' && (
          <div className="ingredients-card">
            <div className="card-header">
              <h3 className="card-title">
                <span className="title-icon">🥗</span>
                食材清单（{recipe.servings || '2人份'}）
              </h3>
              <span className="ingredients-count">{recipe.ingredients.length} 种食材</span>
            </div>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="ingredient-item">
                  <div className="ingredient-info">
                    <span className="ingredient-name">{ingredient.name}</span>
                    <span className="ingredient-amount">{ingredient.amount}</span>
                  </div>
                  {ingredient.note && (
                    <span className="ingredient-note">{ingredient.note}</span>
                  )}
                  <div className="check-box">□</div>
                </li>
              ))}
            </ul>
            <div className="ingredients-footer">
              <button className="add-to-cart-btn" onClick={() => alert('🛒 已加入购物清单')}>
                🛒 加入购物清单
              </button>
            </div>
          </div>
        )}

        {/* 制作步骤 */}
        {activeTab === 'steps' && (
          <div className="steps-card">
            <div className="card-header">
              <h3 className="card-title">
                <span className="title-icon">👩‍🍳</span>
                制作步骤
              </h3>
              <span className="cooking-time">⏱️ 总时间：{recipe.totalTime || recipe.cookTime}</span>
            </div>
            <ol className="steps-list">
              {recipe.steps.map((step) => (
                <li key={step.step} className="step-item">
                  <div className="step-header">
                    <span className="step-number">步骤 {step.step}</span>
                    <span className="step-title">{step.title}</span>
                  </div>
                  <p className="step-description">{step.description}</p>
                  <div className="step-timer">
                    <button className="timer-btn" onClick={() => alert(`⏰ 为步骤${step.step}设置计时器`)}>
                      ⏱️ 设置计时器
                    </button>
                  </div>
                </li>
              ))}
            </ol>
            <div className="steps-footer">
              <button className="done-cooking-btn" onClick={() => alert('🎉 烹饪完成！')}>
                🎉 完成烹饪
              </button>
            </div>
          </div>
        )}

        {/* 小贴士 */}
        <div className="tips-card">
          <h3 className="card-title">
            <span className="title-icon">💡</span>
            小贴士
          </h3>
          <ul className="tips-list">
            {recipe.tips ? (
              recipe.tips.map((tip, index) => (
                <li key={index} className="tip-item">
                  <span className="tip-icon">💡</span>
                  <span className="tip-text">{tip}</span>
                </li>
              ))
            ) : (
              <li className="tip-item">
                <span className="tip-icon">💡</span>
                <span className="tip-text">可根据个人口味调整调料用量</span>
              </li>
            )}
          </ul>
        </div>

        {/* 底部操作按钮 */}
        <div className="bottom-actions">
          <button className="share-btn" onClick={handleShareRecipe}>
            <span className="action-icon">📤</span>
            分享食谱
          </button>
          <button className="adjust-btn" onClick={() => alert('⚖️ 调整份量')}>
            <span className="action-icon">⚖️</span>
            调整份量
          </button>
          <button className="similar-btn" onClick={() => navigate('/food')}>
            <span className="action-icon">🍽️</span>
            更多食谱
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailPage;