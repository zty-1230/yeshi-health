// src/pages/DiaryPage.js
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './DiaryPage.css';

const DiaryPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 使用 useMemo 优化 recipeData
  const recipeData = useMemo(() => location.state || {}, [location.state]);
  
  // ========== 状态管理 ==========
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState(''); // ✅ 添加 fat 状态
  const [mealTime, setMealTime] = useState('早餐'); // ✅ 添加 mealTime 状态
  const [waterAmount, setWaterAmount] = useState(250);

  // 如果有从首页传递的食谱，预填充
  useEffect(() => {
    if (recipeData.recipeName) {
      setFoodName(recipeData.recipeName);
      // alert(`已自动填入食谱：${recipeData.recipeName}`);
    }
  }, [recipeData.recipeName]);

  console.log('DiaryPage收到数据:', recipeData);

  // ========== 表单提交处理 ==========
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 验证必填字段
    if (!foodName.trim()) {
      alert('请输入食物名称！');
      return;
    }

    const mealRecord = {
      foodName,
      calories: calories || 0,
      protein: protein || 0,
      carbs: carbs || 0,
      fat: fat || 0,
      mealTime,
      waterAmount,
      timestamp: new Date().toISOString()
    };

    console.log('保存的饮食记录:', mealRecord);
    alert(`✅ 记录成功！\n${mealTime}: ${foodName}\n热量: ${calories || 0} kcal`);
    
    // 清空表单
    setFoodName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');
    setWaterAmount(250);
    
    // 可选：跳转回首页
    // navigate('/home');
  };

  // ========== 快速添加函数 ==========
  const handleQuickAdd = (food, calories = 0, protein = 0, carbs = 0, fat = 0) => {
    console.log(`快速添加：${food}`, { calories, protein, carbs, fat });
    
    // 设置食物名称
    setFoodName(food);
    
    // 设置营养值
    if (calories > 0) setCalories(calories);
    if (protein > 0) setProtein(protein);
    if (carbs > 0) setCarbs(carbs);
    if (fat > 0) setFat(fat);
    
    // 显示成功提示
    alert(`✅ 已添加：${food}${calories > 0 ? ` (${calories} kcal)` : ''}`);
    
    // 自动选择餐次（如果未选择）
    if (mealTime === '早餐') {
      const currentHour = new Date().getHours();
      if (currentHour < 10) {
        setMealTime('早餐');
      } else if (currentHour < 14) {
        setMealTime('午餐');
      } else if (currentHour < 18) {
        setMealTime('下午茶');
      } else {
        setMealTime('晚餐');
      }
    }
    
    // 滚动到表单区域
    document.querySelector('.record-form-card')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  // 餐次选项
  const mealTimes = ['早餐', '早加餐', '午餐', '下午茶', '晚餐', '夜宵'];

  return (
    <div className="diary-page">
      <header className="diary-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 返回
        </button>
        <h1 className="page-title">记录饮食</h1>
        <div className="header-actions">
          <span className="date-display">{new Date().toLocaleDateString()}</span>
        </div>
      </header>

      <div className="diary-content">
        {/* 通知区域 */}
        {recipeData.recipeId && (
          <div className="notification-card">
            <div className="notification-header">
              <span className="badge">🎉 从首页添加</span>
              <h3>{recipeData.recipeName || '已选食谱'}</h3>
            </div>
            <button
              className="quick-add-btn"
              onClick={() => {
                if (recipeData.recipeName) {
                  handleQuickAdd(
                    recipeData.recipeName,
                    350, // 默认热量值
                    20,  // 默认蛋白质
                    30,  // 默认碳水
                    15   // 默认脂肪
                  );
                } else {
                  alert('请先选择食谱');
                }
              }}
            >
              <span>⚡</span>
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
                required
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
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate(-1)}
              >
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
            {/* 苹果 */}
            <div
              className="suggestion-card"
              onClick={() => handleQuickAdd('苹果', 52, 0.3, 14, 0.2)}
            >
              <span className="suggestion-icon">🍎</span>
              <span className="suggestion-name">苹果</span>
              <span className="suggestion-calories">52 kcal</span>
            </div>
            {/* 鸡蛋 */}
            <div
              className="suggestion-card"
              onClick={() => handleQuickAdd('鸡蛋', 78, 6.3, 0.6, 5.3)}
            >
              <span className="suggestion-icon">🥚</span>
              <span className="suggestion-name">鸡蛋</span>
              <span className="suggestion-calories">78 kcal</span>
            </div>
            {/* 米饭 */}
            <div
              className="suggestion-card"
              onClick={() => handleQuickAdd('米饭', 130, 2.7, 28, 0.3)}
            >
              <span className="suggestion-icon">🍚</span>
              <span className="suggestion-name">米饭</span>
              <span className="suggestion-calories">130 kcal</span>
            </div>
            {/* 鸡胸肉 */}
            <div
              className="suggestion-card"
              onClick={() => handleQuickAdd('鸡胸肉', 165, 31, 0, 3.6)}
            >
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

export default DiaryPage;