import React, { useState } from 'react';


function HabitItem({ habit, onToggle, onDelete, onEdit, onClearHistory }) {
  const [showDetails, setShowDetails] = useState(false);
  
  
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };
  
  
  const isCompletedOnDate = (date) => {
    return habit.completedDates.includes(date);
  };
  
  
  const getStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const completedToday = isCompletedOnDate(today);
    const weekDays = getLast7Days();
    const completedThisWeek = weekDays.filter(date => 
      habit.completedDates.includes(date)
    ).length;
    const progress = Math.round((completedThisWeek / habit.goal) * 100);
    
    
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
    
    return { completedToday, completedThisWeek, progress, streak };
  };
  
  const stats = getStats();
  
  
  const renderDetails = () => {
    if (!showDetails) return null;
    
    return (
      <div className="habit-details">
        <div className="week-view">
          {getLast7Days().map((date) => {
            const dayName = new Date(date).toLocaleDateString('ru-RU', { 
              weekday: 'short' 
            });
            const dayNum = new Date(date).getDate();
            const completed = isCompletedOnDate(date);
            const isToday = date === new Date().toISOString().split('T')[0];
            
            return (
              <div 
                key={date}
                onClick={() => onToggle(habit.id, date)} 
                className={`day-box ${completed ? 'completed' : ''} ${isToday ? 'today' : ''}`}
                style={{ 
                  borderColor: completed ? habit.color : '#e0e0e0',
                  backgroundColor: completed ? habit.color : 'white'
                }}
              >
                <span className="day-name">{dayName}</span>
                <span className="day-num">{dayNum}</span>
              </div>
            );
          })}
        </div>
        
        <div className="habit-actions">
          <button onClick={() => onEdit(habit)} className="btn-small btn-edit">
            ✏️ Редактировать
          </button>
          <button onClick={() => onClearHistory(habit.id)} className="btn-small btn-warning">
            🗑️ Очистить историю
          </button>
          <button onClick={() => onDelete(habit.id)} className="btn-small btn-delete">
            🗑️ Удалить
          </button>
        </div>
      </div>
    );
  };
  
  const categoryIcons = {
    health: '🏃',
    learning: '📚',
    productivity: '⚡',
    mindfulness: '🧘',
    hobby: '🎨'
  };
  
  return (
    <div className="habit-item" style={{ borderLeftColor: habit.color }}>
      <div className="habit-header" onClick={() => setShowDetails(!showDetails)}>
        <div className="habit-info">
          <span className="category-icon">{categoryIcons[habit.category]}</span>
          <h4 className="habit-name">{habit.name}</h4>
        </div>
        <div className="habit-stats">
          <div className="streak" title="Серия дней">
            🔥 {stats.streak}
          </div>
          <div className="progress-ring">
            <svg width="40" height="40">
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="4"
              />
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke={habit.color}
                strokeWidth="4"
                strokeDasharray={`${stats.progress * 1.005} 100`}
                strokeLinecap="round"
                transform="rotate(-90 20 20)"
              />
            </svg>
            <span className="progress-text">{stats.progress}%</span>
          </div>
        </div>
      </div>
      
      <div className="habit-today">
        <button
          onClick={() => onToggle(habit.id, new Date().toISOString().split('T')[0])}
          className={`btn-today ${stats.completedToday ? 'completed' : ''}`}
          style={{ 
            backgroundColor: stats.completedToday ? habit.color : 'transparent',
            borderColor: habit.color
          }}
        >
          {stats.completedToday ? '✓ Выполнено сегодня' : '○ Отметить сегодня'}
        </button>
      </div>
      
      {renderDetails()} {/* Условный рендеринг */}
    </div>
  );
}

export default HabitItem;