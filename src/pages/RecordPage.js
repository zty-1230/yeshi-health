// src/pages/RecordPage.js
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './RecordPage.css';

const RecordPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');
  const [mealTime, setMealTime] = useState('早餐');
  const [waterAmount, setWaterAmount] = useState(250);

  // 从首页传递的数据
  const recipeData = location.state || {};

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('记录成功！');
    navigate(-1); // 返回上一页
  };

  const handleQuickAdd = (recipeName) => {
    setFoodName(recipeName);
  };

  const mealTimes = ['早餐', '早加餐', '午餐', '下午茶', '晚餐', '夜宵'];

  return (
    <div className="record-page">
      {/* 顶部导航 */}
      <header className="record-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 返回
        </button>
        <h1 className="page-title">记录饮食</h1>
        <div className="header-actions">
          <span className="date-display">{new Date().toLocaleDateString()}</span>
        </div>
      </header>

      <div className="record-content">
        {/* 如果有从首页传递的食谱 */}
        {recipeData.recipeId && (
          <div className="quick-add-card">
            <div className="quick-add-header">
              <span className="badge">从首页添加</span>
              <h3>{recipeData.recipeName || '已选食谱'}</h3>
            </div>
            <button 
              className="quick-add-btn"
              onClick={() => handleQuickAdd(recipeData.recipeName)}
            >
              快速添加此食谱
            </button>
          </div>
        )}

        {/* 记录表单 */}
        <div className="record-form-card">
          <h2 className="form-title">
            <span className="form-icon">🍽️</span>
            记录一餐
          </h2>

          <form onSubmit={handleSubmit}>
            {/* 餐次选择 */}
            <div className="form-section">
              <label className="section-label">选择餐次</label>
              <div className="meal-time-grid">
                {mealTimes.map(time => (
                  <button
                    key={time}
                    type="button"
                    className={`meal-time-btn ${mealTime === time ? 'active' : ''}`}
                    onClick={() => setMealTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* 食物名称 */}
            <div className="form-group">
              <label>食物名称</label>
              <input
                type="text"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                placeholder="输入食物名称"
                className="food-input"
              />
            </div>

            {/* 营养信息 */}
            <div className="nutrition-grid">
              <div className="form-group">
                <label>热量 (kcal)</label>
                <input
                  type="number"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                  placeholder="0"
                  className="nutrition-input"
                />
              </div>
              <div className="form-group">
                <label>蛋白质 (g)</label>
                <input
                  type="number"
                  value={protein}
                  onChange={(e) => setProtein(e.target.value)}
                  placeholder="0"
                  className="nutrition-input"
                />
              </div>
              <div className="form-group">
                <label>碳水 (g)</label>
                <input
                  type="number"
                  value={carbs}
                  onChange={(e) => setCarbs(e.target.value)}
                  placeholder="0"
                  className="nutrition-input"
                />
              </div>
              <div className="form-group">
                <label>脂肪 (g)</label>
                <input
                  type="number"
                  value={fat}
                  onChange={(e) => setFat(e.target.value)}
                  placeholder="0"
                  className="nutrition-input"
                />
              </div>
            </div>

            {/* 饮水记录 */}
            <div className="form-section">
              <label className="section-label">
                <span className="section-icon">💧</span>
                饮水记录
              </label>
              <div className="water-record">
                <div className="water-amount">
                  <button 
                    type="button"
                    className="water-btn minus"
                    onClick={() => setWaterAmount(Math.max(0, waterAmount - 50))}
                  >
                    -
                  </button>
                  <span className="water-value">{waterAmount} ml</span>
                  <button 
                    type="button"
                    className="water-btn plus"
                    onClick={() => setWaterAmount(waterAmount + 50)}
                  >
                    +
                  </button>
                </div>
                <div className="water-presets">
                  {[100, 200, 250, 300, 500].map(amount => (
                    <button
                      key={amount}
                      type="button"
                      className="water-preset-btn"
                      onClick={() => setWaterAmount(amount)}
                    >
                      {amount}ml
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 提交按钮 */}
            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={() => navigate(-1)}>
                取消
              </button>
              <button type="submit" className="submit-btn">
                保存记录
              </button>
            </div>
          </form>
        </div>

        {/* 快速记录建议 */}
        <div className="quick-suggestions">
          <h3 className="suggestions-title">
            <span className="suggestions-icon">⚡</span>
            快速记录建议
          </h3>
          <div className="suggestions-grid">
            <div className="suggestion-card" onClick={() => handleQuickAdd('苹果')}>
              <span className="suggestion-icon">🍎</span>
              <span className="suggestion-name">苹果</span>
              <span className="suggestion-calories">52 kcal</span>
            </div>
            <div className="suggestion-card" onClick={() => handleQuickAdd('鸡蛋')}>
              <span className="suggestion-icon">🥚</span>
              <span className="suggestion-name">鸡蛋</span>
              <span className="suggestion-calories">78 kcal</span>
            </div>
            <div className="suggestion-card" onClick={() => handleQuickAdd('米饭')}>
              <span className="suggestion-icon">🍚</span>
              <span className="suggestion-name">米饭</span>
              <span className="suggestion-calories">130 kcal</span>
            </div>
            <div className="suggestion-card" onClick={() => handleQuickAdd('鸡胸肉')}>
              <span className="suggestion-icon">🍗</span>
              <span className="suggestion-name">鸡胸肉</span>
              <span className="suggestion-calories">165 kcal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordPage;