import React, { useState } from 'react';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';
import HabitStats from './components/HabitStats';
import SearchFilter from './components/SearchFilter';
import WeeklyView from './components/WeeklyView';
import './App.css';

function App() {
 
  const [habits, setHabits] = useState([
    {
      id: 1,
      name: 'Пить 2 литра воды',
      category: 'health',
      color: '#4facfe',
      goal: 7,
      completedDates: [
        new Date().toISOString().split('T')[0],
        new Date(Date.now() - 86400000).toISOString().split('T')[0]
      ],
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      name: 'Читать 30 минут',
      category: 'learning',
      color: '#667eea',
      goal: 5,
      completedDates: [new Date().toISOString().split('T')[0]],
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      name: 'Утренняя зарядка',
      category: 'health',
      color: '#43e97b',
      goal: 6,
      completedDates: [],
      createdAt: new Date().toISOString()
    }
  ]);
  
  
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created');
  const [editingHabit, setEditingHabit] = useState(null);
  const [showStats, setShowStats] = useState(true);
  
  
  const handleAdd = (habitData) => {
    const newHabit = {
      ...habitData,
      id: Date.now()
    };
    setHabits([...habits, newHabit]); 
  };
  
  
  const handleEdit = (id, habitData) => {
    if (id === null) {
      setEditingHabit(null);
      return;
    }
    
    if (habitData.id) {
      setHabits(
        habits.map(habit =>
          habit.id === habitData.id ? habitData : habit
        )
      );
    } else {
      handleAdd(habitData);
    }
    setEditingHabit(null);
  };
  

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту привычку?')) {
      setHabits(habits.filter(habit => habit.id !== id));
    }
  };
  

  const handleToggle = (habitId, date) => {
    setHabits(
      habits.map(habit => {
        if (habit.id === habitId) {
          const isCompleted = habit.completedDates.includes(date);
          return {
            ...habit,
            completedDates: isCompleted
              ? habit.completedDates.filter(d => d !== date)
              : [...habit.completedDates, date]
          };
        }
        return habit;
      })
    );
  };
  
  const handleClearHistory = (habitId) => {
    if (window.confirm('Очистить всю историю выполнения?')) {
      setHabits(
        habits.map(habit =>
          habit.id === habitId ? { ...habit, completedDates: [] } : habit
        )
      );
    }
  };
  
  const getFilteredHabits = () => {
    let filtered = [...habits];
    
    if (filter !== 'all') {
      filtered = filtered.filter(habit => habit.category === filter);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(habit =>
        habit.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'progress':
          return b.completedDates.length - a.completedDates.length;
        case 'streak':
          // Упрощенная логика streak
          return b.completedDates.length - a.completedDates.length;
        default:
          return 0;
      }
    });
    
    return filtered;
  };
  
  const filteredHabits = getFilteredHabits();
  
  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 Трекер привычек</h1>
        <p className="subtitle">Формируйте полезные привычки каждый день</p>
      </header>
      
      <div className="app-content">
        <HabitForm
          onAdd={handleAdd}
          onEdit={handleEdit}
          editingHabit={editingHabit}
        />
        
        <button 
          onClick={() => setShowStats(!showStats)}
          className="btn-toggle-stats"
        >
          {showStats ? '📊 Скрыть статистику' : '📊 Показать статистику'}
        </button>
        
        {showStats && habits.length > 0 && (
          <>
            <HabitStats habits={habits} />
            <WeeklyView habits={habits} />
          </>
        )}
        
        {habits.length > 0 && (
          <SearchFilter
            filter={filter}
            onFilterChange={setFilter}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        )}
        
        <HabitList
          habits={filteredHabits}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={(habit) => setEditingHabit(habit)}
          onClearHistory={handleClearHistory}
        />
      </div>
    </div>
  );
}

export default App;