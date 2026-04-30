import React, { useState } from 'react';


function HabitForm({ onAdd, onEdit, editingHabit }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('health');
  const [color, setColor] = useState('#667eea');
  const [goal, setGoal] = useState(7); 
  
 
  const resetForm = () => {
    setName('');
    setCategory('health');
    setColor('#667eea');
    setGoal(7);
  };
  
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === '') return;
    
    const habitData = {
      name: name.trim(),
      category,
      color,
      goal,
      completedDates: [],
      createdAt: new Date().toISOString()
    };
    
    if (editingHabit) {
      onEdit(editingHabit.id, habitData);
    } else {
      onAdd(habitData);
    }
    
    resetForm();
  };
  
  const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#fee140'];
  
  return (
    <form onSubmit={handleSubmit} className="habit-form">
      <h3>{editingHabit ? 'Редактировать привычку' : 'Новая привычка'}</h3>
      
      <div className="form-group">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)} 
          placeholder="Название привычки (например: 'Пить воду')"
          className="form-input"
          required
        />
      </div>
      
      <div className="form-group">
        <label>Категория:</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="form-select"
        >
          <option value="health">🏃 Здоровье</option>
          <option value="learning">📚 Обучение</option>
          <option value="productivity">⚡ Продуктивность</option>
          <option value="mindfulness">🧘 Осознанность</option>
          <option value="hobby">🎨 Хобби</option>
        </select>
      </div>
      
      <div className="form-group">
        <label>Цвет:</label>
        <div className="color-picker">
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)} 
              className={`color-option ${color === c ? 'active' : ''}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
      
      <div className="form-group">
        <label>Цель (дней в неделю): {goal}</label>
        <input
          type="range"
          min="1"
          max="7"
          value={goal}
          onChange={(e) => setGoal(Number(e.target.value))}
          className="range-input"
        />
      </div>
      
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingHabit ? '💾 Сохранить' : '➕ Добавить'}
        </button>
        {editingHabit && (
          <button 
            type="button" 
            onClick={() => onEdit(null)} 
            className="btn btn-cancel"
          >
            Отмена
          </button>
        )}
      </div>
    </form>
  );
}

export default HabitForm;