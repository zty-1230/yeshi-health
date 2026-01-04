// 在 src/data/recipes.js 创建这个文件
export const allRecipes = [
  // 低脂减重类 (24个中的6个示例)
  { id: 1, name: '低脂蔬菜鸡蛋沙拉', calories: 320, protein: 18, carbs: 35, fat: 12, time: '15分钟', difficulty: '简单', category: 'light', tags: ['低脂', '早餐'], rating: 4.8, cookCount: 1254, isFavorite: true, icon: '🥗', color: '#81C784' },
  { id: 2, name: '全麦三明治', calories: 280, protein: 15, carbs: 40, fat: 8, time: '10分钟', difficulty: '简单', category: 'light', tags: ['低脂', '低卡'], rating: 4.7, cookCount: 892, isFavorite: false, icon: '🥪', color: '#FFD166' },
  { id: 3, name: '蔬菜豆腐汤', calories: 180, protein: 12, carbs: 20, fat: 6, time: '15分钟', difficulty: '简单', category: 'light', tags: ['低脂', '素食'], rating: 4.5, cookCount: 678, isFavorite: true, icon: '🍲', color: '#FF6B6B' },
  { id: 4, name: '蒸鸡胸肉', calories: 250, protein: 30, carbs: 0, fat: 8, time: '25分钟', difficulty: '简单', category: 'light', tags: ['低脂', '高蛋白'], rating: 4.8, cookCount: 1890, isFavorite: true, icon: '🍗', color: '#4CAF50' },
  { id: 5, name: '鸡胸肉沙拉', calories: 320, protein: 25, carbs: 20, fat: 12, time: '15分钟', difficulty: '简单', category: 'light', tags: ['低脂', '高蛋白'], rating: 4.8, cookCount: 1789, isFavorite: true, icon: '🥗', color: '#81C784' },
  { id: 6, name: '菠菜蘑菇炒蛋', calories: 260, protein: 16, carbs: 15, fat: 12, time: '12分钟', difficulty: '简单', category: 'light', tags: ['低脂', '快手'], rating: 4.7, cookCount: 987, isFavorite: false, icon: '🍳', color: '#66BB6A' },
  
  // 低脂减重类 - 更多
  { id: 19, name: '凉拌黄瓜鸡丝', calories: 200, protein: 20, carbs: 10, fat: 8, time: '15分钟', difficulty: '简单', category: 'light', tags: ['低脂', '凉拌'], rating: 4.6, cookCount: 765, isFavorite: false, icon: '🥒', color: '#4CAF50' },
  { id: 20, name: '番茄炖豆腐', calories: 220, protein: 15, carbs: 20, fat: 10, time: '25分钟', difficulty: '简单', category: 'light', tags: ['低脂', '素食'], rating: 4.5, cookCount: 543, isFavorite: true, icon: '🍅', color: '#FF6B6B' },
  { id: 21, name: '清蒸鲈鱼', calories: 280, protein: 25, carbs: 0, fat: 12, time: '30分钟', difficulty: '中等', category: 'light', tags: ['低脂', '海鲜'], rating: 4.8, cookCount: 987, isFavorite: true, icon: '🐟', color: '#4FC3F7' },
  { id: 22, name: '冬瓜排骨汤', calories: 240, protein: 20, carbs: 15, fat: 10, time: '45分钟', difficulty: '中等', category: 'light', tags: ['低脂', '汤类'], rating: 4.7, cookCount: 654, isFavorite: false, icon: '🍲', color: '#A5D6A7' },
  { id: 23, name: '西兰花炒虾仁', calories: 260, protein: 22, carbs: 12, fat: 12, time: '20分钟', difficulty: '简单', category: 'light', tags: ['低脂', '海鲜'], rating: 4.8, cookCount: 876, isFavorite: true, icon: '🥦', color: '#4CAF50' },
  { id: 24, name: '木耳炒山药', calories: 180, protein: 8, carbs: 30, fat: 6, time: '20分钟', difficulty: '简单', category: 'light', tags: ['低脂', '素食'], rating: 4.4, cookCount: 432, isFavorite: false, icon: '🍄', color: '#8D6E63' },
  
  // 高蛋白类 (18个中的6个示例)
  { id: 7, name: '香煎鸡胸肉套餐', calories: 450, protein: 35, carbs: 40, fat: 15, time: '25分钟', difficulty: '中等', category: 'protein', tags: ['高蛋白', '增肌'], rating: 4.9, cookCount: 3120, isFavorite: true, icon: '🍱', color: '#4CAF50' },
  { id: 8, name: '牛肉藜麦饭', calories: 480, protein: 32, carbs: 50, fat: 16, time: '35分钟', difficulty: '中等', category: 'protein', tags: ['高蛋白', '健身'], rating: 4.8, cookCount: 1567, isFavorite: false, icon: '🍚', color: '#8D6E63' },
  { id: 9, name: '烤三文鱼配时蔬', calories: 420, protein: 30, carbs: 25, fat: 20, time: '30分钟', difficulty: '中等', category: 'protein', tags: ['高蛋白', 'Omega-3'], rating: 4.9, cookCount: 1234, isFavorite: true, icon: '🐟', color: '#4FC3F7' },
  { id: 10, name: '健身餐盒', calories: 520, protein: 40, carbs: 45, fat: 18, time: '40分钟', difficulty: '中等', category: 'protein', tags: ['高蛋白', '健身'], rating: 4.9, cookCount: 876, isFavorite: false, icon: '💪', color: '#3F51B5' },
  { id: 11, name: '蛋白粉燕麦', calories: 280, protein: 25, carbs: 35, fat: 5, time: '5分钟', difficulty: '简单', category: 'protein', tags: ['高蛋白', '增肌'], rating: 4.5, cookCount: 543, isFavorite: false, icon: '🥤', color: '#9C27B0' },
  { id: 12, name: '鸡蛋牛肉卷', calories: 380, protein: 28, carbs: 25, fat: 18, time: '20分钟', difficulty: '中等', category: 'protein', tags: ['高蛋白', '快手'], rating: 4.7, cookCount: 765, isFavorite: true, icon: '🌯', color: '#FF9800' },
  
  // 高蛋白类 - 更多
  { id: 25, name: '酱牛肉', calories: 350, protein: 30, carbs: 10, fat: 20, time: '60分钟', difficulty: '困难', category: 'protein', tags: ['高蛋白', '肉类'], rating: 4.8, cookCount: 987, isFavorite: true, icon: '🥩', color: '#8D6E63' },
  { id: 26, name: '虾仁蒸蛋', calories: 220, protein: 20, carbs: 5, fat: 12, time: '20分钟', difficulty: '简单', category: 'protein', tags: ['高蛋白', '海鲜'], rating: 4.7, cookCount: 765, isFavorite: false, icon: '🍤', color: '#FF6B6B' },
  { id: 27, name: '鸡胸肉丸', calories: 300, protein: 25, carbs: 15, fat: 15, time: '35分钟', difficulty: '中等', category: 'protein', tags: ['高蛋白', '肉类'], rating: 4.6, cookCount: 543, isFavorite: true, icon: '🍡', color: '#4CAF50' },
  { id: 28, name: '豆腐肉末', calories: 280, protein: 22, carbs: 10, fat: 16, time: '25分钟', difficulty: '简单', category: 'protein', tags: ['高蛋白', '素食'], rating: 4.5, cookCount: 654, isFavorite: false, icon: '🧆', color: '#A5D6A7' },
  { id: 29, name: '金枪鱼沙拉', calories: 320, protein: 28, carbs: 15, fat: 18, time: '15分钟', difficulty: '简单', category: 'protein', tags: ['高蛋白', '海鲜'], rating: 4.7, cookCount: 876, isFavorite: true, icon: '🐟', color: '#2196F3' },
  { id: 30, name: '羊肉炖萝卜', calories: 380, protein: 26, carbs: 20, fat: 22, time: '50分钟', difficulty: '中等', category: 'protein', tags: ['高蛋白', '肉类'], rating: 4.8, cookCount: 543, isFavorite: false, icon: '🥘', color: '#FF9800' },
  
  // 早餐类 (32个中的6个示例)
  { id: 13, name: '全麦鸡蛋三明治', calories: 320, protein: 18, carbs: 35, fat: 12, time: '15分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '低脂'], rating: 4.8, cookCount: 1254, isFavorite: true, icon: '🥪', color: '#FFD166' },
  { id: 14, name: '燕麦水果杯', calories: 220, protein: 8, carbs: 40, fat: 4, time: '5分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '低脂'], rating: 4.7, cookCount: 892, isFavorite: true, icon: '🥣', color: '#A5D6A7' },
  { id: 15, name: '蔬菜鸡蛋卷', calories: 280, protein: 15, carbs: 25, fat: 10, time: '20分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '低卡'], rating: 4.6, cookCount: 567, isFavorite: false, icon: '🍳', color: '#FF9E6D' },
  { id: 16, name: '牛油果吐司', calories: 320, protein: 10, carbs: 35, fat: 15, time: '10分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '健康脂肪'], rating: 4.6, cookCount: 987, isFavorite: true, icon: '🥑', color: '#4CAF50' },
  { id: 17, name: '酸奶麦片', calories: 250, protein: 12, carbs: 40, fat: 6, time: '3分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '快手'], rating: 4.5, cookCount: 1543, isFavorite: false, icon: '🥛', color: '#2196F3' },
  { id: 18, name: '香蕉燕麦饼', calories: 180, protein: 6, carbs: 30, fat: 5, time: '15分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '低卡'], rating: 4.4, cookCount: 432, isFavorite: false, icon: '🍪', color: '#8D6E63' },
  
  // 早餐类 - 更多
  { id: 31, name: '豆浆油条', calories: 350, protein: 12, carbs: 45, fat: 15, time: '10分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '传统'], rating: 4.7, cookCount: 2345, isFavorite: true, icon: '🥛', color: '#FFD166' },
  { id: 32, name: '小米粥', calories: 150, protein: 5, carbs: 30, fat: 2, time: '30分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '养胃'], rating: 4.6, cookCount: 1876, isFavorite: false, icon: '🍲', color: '#FF9800' },
  { id: 33, name: '煎饺', calories: 380, protein: 15, carbs: 40, fat: 18, time: '25分钟', difficulty: '中等', category: 'breakfast', tags: ['早餐', '中式'], rating: 4.8, cookCount: 1567, isFavorite: true, icon: '🥟', color: '#FF6B6B' },
  { id: 34, name: '法式吐司', calories: 320, protein: 12, carbs: 40, fat: 12, time: '15分钟', difficulty: '简单', category: 'breakfast', tags: ['早餐', '西式'], rating: 4.5, cookCount: 987, isFavorite: false, icon: '🍞', color: '#FFD166' },
  { id: 35, name: '皮蛋瘦肉粥', calories: 280, protein: 18, carbs: 35, fat: 8, time: '40分钟', difficulty: '中等', category: 'breakfast', tags: ['早餐', '粥类'], rating: 4.7, cookCount: 1234, isFavorite: true, icon: '🍲', color: '#8D6E63' },
  { id: 36, name: '鸡蛋灌饼', calories: 350, protein: 15, carbs: 40, fat: 15, time: '20分钟', difficulty: '中等', category: 'breakfast', tags: ['早餐', '中式'], rating: 4.8, cookCount: 876, isFavorite: true, icon: '🫓', color: '#FF9800' },
  
  // 快手菜类
  { id: 37, name: '番茄鸡蛋面', calories: 380, protein: 20, carbs: 55, fat: 10, time: '20分钟', difficulty: '简单', category: 'quick', tags: ['快手', '家常'], rating: 4.6, cookCount: 2345, isFavorite: true, icon: '🍜', color: '#FF9800' },
  { id: 38, name: '蒜蓉西兰花', calories: 120, protein: 8, carbs: 15, fat: 5, time: '10分钟', difficulty: '简单', category: 'quick', tags: ['快手', '素食'], rating: 4.5, cookCount: 987, isFavorite: false, icon: '🥦', color: '#4CAF50' },
  { id: 39, name: '青椒肉丝', calories: 280, protein: 22, carbs: 12, fat: 16, time: '15分钟', difficulty: '简单', category: 'quick', tags: ['快手', '家常'], rating: 4.7, cookCount: 1567, isFavorite: true, icon: '🌶️', color: '#FF6B6B' },
  { id: 40, name: '酸辣土豆丝', calories: 180, protein: 4, carbs: 35, fat: 6, time: '12分钟', difficulty: '简单', category: 'quick', tags: ['快手', '素食'], rating: 4.6, cookCount: 876, isFavorite: false, icon: '🥔', color: '#FF9800' },
  { id: 41, name: '蚝油生菜', calories: 80, protein: 3, carbs: 10, fat: 4, time: '8分钟', difficulty: '简单', category: 'quick', tags: ['快手', '素食'], rating: 4.4, cookCount: 654, isFavorite: true, icon: '🥬', color: '#4CAF50' },
  { id: 42, name: '麻婆豆腐', calories: 320, protein: 18, carbs: 20, fat: 18, time: '25分钟', difficulty: '中等', category: 'quick', tags: ['快手', '川菜'], rating: 4.8, cookCount: 1987, isFavorite: true, icon: '🧆', color: '#FF6B6B' },
  
  // 健身餐类
  { id: 43, name: '健身增肌餐', calories: 580, protein: 45, carbs: 50, fat: 20, time: '45分钟', difficulty: '中等', category: 'fitness', tags: ['健身', '增肌'], rating: 4.9, cookCount: 765, isFavorite: false, icon: '💪', color: '#3F51B5' },
  { id: 44, name: '减脂营养餐', calories: 420, protein: 35, carbs: 40, fat: 15, time: '35分钟', difficulty: '中等', category: 'fitness', tags: ['健身', '减脂'], rating: 4.8, cookCount: 987, isFavorite: true, icon: '🥗', color: '#81C784' },
  { id: 45, name: '运动后恢复餐', calories: 480, protein: 38, carbs: 55, fat: 16, time: '30分钟', difficulty: '中等', category: 'fitness', tags: ['健身', '恢复'], rating: 4.7, cookCount: 543, isFavorite: false, icon: '🏃', color: '#2196F3' },
  
  // 健康甜点类
  { id: 46, name: '水果酸奶杯', calories: 200, protein: 10, carbs: 30, fat: 4, time: '8分钟', difficulty: '简单', category: 'dessert', tags: ['甜点', '低脂'], rating: 4.6, cookCount: 1567, isFavorite: true, icon: '🍓', color: '#E91E63' },
  { id: 47, name: '香蕉燕麦饼干', calories: 180, protein: 6, carbs: 30, fat: 5, time: '25分钟', difficulty: '简单', category: 'dessert', tags: ['甜点', '低卡'], rating: 4.4, cookCount: 432, isFavorite: false, icon: '🍪', color: '#8D6E63' },
  { id: 48, name: '紫薯糯米糍', calories: 220, protein: 4, carbs: 45, fat: 3, time: '40分钟', difficulty: '中等', category: 'dessert', tags: ['甜点', '传统'], rating: 4.7, cookCount: 765, isFavorite: true, icon: '🍡', color: '#9C27B0' },
];

// 分类数据 - 基于实际数据动态计算
export const categories = [
  { 
    id: 'all', 
    name: '全部食谱', 
    icon: '🍽️', 
    count: allRecipes.length, // 动态计算：48
    color: '#4CAF50' 
  },
  { 
    id: 'light', 
    name: '低脂减重', 
    icon: '🥦', 
    count: allRecipes.filter(r => r.category === 'light').length, // 动态计算：12
    color: '#81C784' 
  },
  { 
    id: 'protein', 
    name: '高蛋白', 
    icon: '💪', 
    count: allRecipes.filter(r => r.category === 'protein').length, // 动态计算：12
    color: '#2196F3' 
  },
  { 
    id: 'breakfast', 
    name: '早餐', 
    icon: '☕', 
    count: allRecipes.filter(r => r.category === 'breakfast').length, // 动态计算：12
    color: '#FFD166' 
  },
  { 
    id: 'quick', 
    name: '快手菜', 
    icon: '⚡', 
    count: allRecipes.filter(r => r.category === 'quick').length, // 动态计算：6
    color: '#FF9800' 
  },
  { 
    id: 'fitness', 
    name: '健身餐', 
    icon: '🏋️', 
    count: allRecipes.filter(r => r.category === 'fitness').length, // 动态计算：3
    color: '#3F51B5' 
  },
  { 
    id: 'dessert', 
    name: '健康甜点', 
    icon: '🍰', 
    count: allRecipes.filter(r => r.category === 'dessert').length, // 动态计算：3
    color: '#E91E63' 
  },
];