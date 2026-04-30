import React from 'react';


function WeeklyView({ habits }) {
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push({
        date: d.toISOString().split('T')[0],
        dayName: d.toLocaleDateString('ru-RU', { weekday: 'short' }),
        dayNum: d.getDate()
      });
    }
    return days;
  };
  
  const days = getLast7Days();
  
  return (
    <div className="weekly-view">
      <h3>📅 Недельный обзор</h3>
      <div className="weekly-grid">
        <div className="habit-column"></div>
        {days.map((day) => (
          <div key={day.date} className="day-column">
            <div className="day-header">
              <span className="day-name">{day.dayName}</span>
              <span className="day-number">{day.dayNum}</span>
            </div>
          </div>
        ))}
      </div>
      
      {habits.map((habit) => (
        <div key={habit.id} className="weekly-row">
          <div className="habit-name-small" style={{ color: habit.color }}>
            {habit.name}
          </div>
          {days.map((day) => {
            const completed = habit.completedDates.includes(day.date);
            return (
              <div 
                key={day.date} 
                className={`day-cell ${completed ? 'completed' : ''}`}
                style={{ 
                  backgroundColor: completed ? habit.color : '#f5f5f5'
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default WeeklyView;