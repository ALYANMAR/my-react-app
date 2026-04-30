import React from 'react';
import HabitItem from './HabitItem';


function HabitList({ habits, onToggle, onDelete, onEdit, onClearHistory }) {
  
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>Нет привычек</h3>
        <p>Добавьте первую привычку, чтобы начать отслеживать прогресс!</p>
      </div>
    );
  }
  
  
  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id} 
          habit={habit}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onClearHistory={onClearHistory}
        />
      ))}
    </div>
  );
}

export default HabitList;