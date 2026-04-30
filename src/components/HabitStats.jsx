import React from 'react';


function HabitStats({ habits }) {
  
  const calculateStats = () => {
    const totalHabits = habits.length;
    const today = new Date().toISOString().split('T')[0];
    
    let completedToday = 0;
    let totalStreak = 0;
    const categoryStats = {};
    
    habits.forEach(habit => {
      if (habit.completedDates.includes(today)) {
        completedToday++;
      }
      
      
      let streak = 0;
      for (let i = 0; i < habit.completedDates.length; i++) {
        const checkDate = new Date();
        checkDate.setDate(checkDate.getDate() - i);
        const dateStr = checkDate.toISOString().split('T')[0];
        if (habit.completedDates.includes(dateStr)) {
          streak++;
        } else if (i > 0) {
          break;
        }
      }
      totalStreak += streak;
      
      
      if (!categoryStats[habit.category]) {
        categoryStats[habit.category] = { total: 0, completed: 0 };
      }
      categoryStats[habit.category].total++;
      if (habit.completedDates.includes(today)) {
        categoryStats[habit.category].completed++;
      }
    });
    
    const completionRate = totalHabits > 0 
      ? Math.round((completedToday / totalHabits) * 100) 
      : 0;
    
    return { totalHabits, completedToday, completionRate, totalStreak, categoryStats };
  };
  
  const stats = calculateStats();
  
  const categoryNames = {
    health: '🏃 Здоровье',
    learning: '📚 Обучение',
    productivity: '⚡ Продуктивность',
    mindfulness: '🧘 Осознанность',
    hobby: '🎨 Хобби'
  };
  
  return (
    <div className="stats-container">
      <h3>📊 Общая статистика</h3>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalHabits}</div>
          <div className="stat-label">Всего привычек</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completedToday}</div>
          <div className="stat-label">Выполнено сегодня</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completionRate}%</div>
          <div className="stat-label">Процент выполнения</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalStreak}</div>
          <div className="stat-label">Общая серия дней</div>
        </div>
      </div>
      
      
      {Object.keys(stats.categoryStats).length > 0 && (
        <div className="category-stats">
          <h4>По категориям:</h4>
          {Object.entries(stats.categoryStats).map(([category, data]) => (
            <div key={category} className="category-row">
              <span>{categoryNames[category]}</span>
              <div className="category-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${(data.completed / data.total) * 100}%`,
                      backgroundColor: getCategoryColor(category)
                    }}
                  />
                </div>
                <span>{data.completed}/{data.total}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
  
  function getCategoryColor(category) {
    const colors = {
      health: '#43e97b',
      learning: '#667eea',
      productivity: '#fa709a',
      mindfulness: '#4facfe',
      hobby: '#fee140'
    };
    return colors[category] || '#667eea';
  }
}

export default HabitStats;