// src/pages/NutritionPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NutritionPage.css';

const NutritionPage = () => {
  const navigate = useNavigate();

  const nutritionData = {
    calories: { current: 920, target: 1800, percent: 51 },
    protein: { current: 61, target: 90, percent: 68 },
    carbs: { current: 120, target: 225, percent: 53 },
    fat: { current: 30, target: 50, percent: 60 },
    water: { current: 1.2, target: 2.0, percent: 60 }
  };

  const dailyMeals = [
    { time: '早餐', name: '全麦面包+鸡蛋', calories: 320, protein: 18 },
    { time: '午餐', name: '鸡胸肉沙拉', calories: 380, protein: 35 },
    { time: '晚餐', name: '待记录', calories: 0, protein: 0 }
  ];

  const suggestions = [
    { icon: '👍', text: '蛋白质摄入充足，继续保持' },
    { icon: '⚖️', text: '建议晚餐增加蔬菜摄入' },
    { icon: '💧', text: '今日饮水目标已完成60%' }
  ];

  return (
    <div className="nutrition-page">
      {/* 顶部导航 */}
      <header className="nutrition-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 返回
        </button>
        <h1 className="page-title">营养分析</h1>
        <div className="date-selector">
          <span className="date-text">{new Date().toLocaleDateString()}</span>
        </div>
      </header>

      <div className="nutrition-content">
        {/* 今日概览 */}
        <div className="overview-card">
          <h2 className="overview-title">
            <span className="overview-icon">📊</span>
            今日营养概览
          </h2>
          <div className="overview-grid">
            {/* 热量 */}
            <div className="nutrient-card">
              <div className="nutrient-header">
                <span className="nutrient-icon">🔥</span>
                <span className="nutrient-name">热量</span>
              </div>
              <div className="nutrient-value">{nutritionData.calories.current}/{nutritionData.calories.target} kcal</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${nutritionData.calories.percent}%` }}></div>
              </div>
              <div className="nutrient-percent">{nutritionData.calories.percent}%</div>
            </div>

            {/* 蛋白质 */}
            <div className="nutrient-card">
              <div className="nutrient-header">
                <span className="nutrient-icon">💪</span>
                <span className="nutrient-name">蛋白质</span>
              </div>
              <div className="nutrient-value">{nutritionData.protein.current}/{nutritionData.protein.target} g</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${nutritionData.protein.percent}%` }}></div>
              </div>
              <div className="nutrient-percent">{nutritionData.protein.percent}%</div>
            </div>

            {/* 碳水 */}
            <div className="nutrient-card">
              <div className="nutrient-header">
                <span className="nutrient-icon">🌾</span>
                <span className="nutrient-name">碳水</span>
              </div>
              <div className="nutrient-value">{nutritionData.carbs.current}/{nutritionData.carbs.target} g</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${nutritionData.carbs.percent}%` }}></div>
              </div>
              <div className="nutrient-percent">{nutritionData.carbs.percent}%</div>
            </div>

            {/* 脂肪 */}
            <div className="nutrient-card">
              <div className="nutrient-header">
                <span className="nutrient-icon">🥑</span>
                <span className="nutrient-name">脂肪</span>
              </div>
              <div className="nutrient-value">{nutritionData.fat.current}/{nutritionData.fat.target} g</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${nutritionData.fat.percent}%` }}></div>
              </div>
              <div className="nutrient-percent">{nutritionData.fat.percent}%</div>
            </div>
          </div>
        </div>

        {/* 饮水进度 */}
        <div className="water-card">
          <h3 className="water-title">
            <span className="water-icon">💧</span>
            饮水进度
          </h3>
          <div className="water-progress">
            <div className="water-bar">
              <div className="water-fill" style={{ width: `${nutritionData.water.percent}%` }}></div>
            </div>
            <div className="water-info">
              <span className="water-value">{nutritionData.water.current}/{nutritionData.water.target} L</span>
              <span className="water-percent">{nutritionData.water.percent}%</span>
            </div>
          </div>
          <div className="water-tips">
            <span>建议每小时喝200ml水</span>
          </div>
        </div>

        {/* 今日餐次 */}
        <div className="meals-card">
          <h3 className="meals-title">
            <span className="meals-icon">🍽️</span>
            今日餐次记录
          </h3>
          <div className="meals-list">
            {dailyMeals.map((meal, index) => (
              <div key={index} className="meal-item">
                <div className="meal-time">{meal.time}</div>
                <div className="meal-info">
                  <div className="meal-name">{meal.name}</div>
                  <div className="meal-nutrition">
                    <span className="meal-calories">{meal.calories} kcal</span>
                    {meal.protein > 0 && <span className="meal-protein">{meal.protein} g 蛋白质</span>}
                  </div>
                </div>
                {meal.calories === 0 ? (
                  <button className="record-meal-btn" onClick={() => navigate('/record')}>
                    去记录
                  </button>
                ) : (
                  <span className="recorded-badge">✓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 健康建议 */}
        <div className="suggestions-card">
          <h3 className="suggestions-title">
            <span className="suggestions-icon">💡</span>
            健康建议
          </h3>
          <div className="suggestions-list">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="suggestion-item">
                <span className="suggestion-icon">{suggestion.icon}</span>
                <span className="suggestion-text">{suggestion.text}</span>
              </div>
            ))}
          </div>
          <button className="view-details-btn" onClick={() => navigate('/record')}>
            查看详细记录
          </button>
        </div>
      </div>
    </div>
  );
};

export default NutritionPage;