
import React, { useState, useMemo } from 'react';
import HabitForm from '../components/HabitForm.jsx';
import HabitList from '../components/HabitList.jsx';
import SearchFilter from '../components/SearchFilter.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

function HomePage({ habits, addHabit, deleteHabit, toggleHabit, updateHabit, onEdit }) {
  const { theme } = useTheme();

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [editingHabit, setEditingHabit] = useState(null);

  const filteredHabits = useMemo(() => {
    let result = [...habits];

    if (searchTerm.trim()) {
      result = result.filter(h => 
        h.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filter !== 'all') {
      result = result.filter(h => h.category === filter);
    }
 
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'progress': {
          const getProgress = (h) => {
            const weekDays = getLast7Days();
            const completed = weekDays.filter(d => h.completedDates.includes(d)).length;
            return completed / h.goal;
          };
          return getProgress(b) - getProgress(a);
        }
        case 'streak': {
          const getStreak = (h) => {
            let streak = 0;
            for (let i = 0; i < h.completedDates.length; i++) {
              const checkDate = new Date();
              checkDate.setDate(checkDate.getDate() - i);
              const dateStr = checkDate.toISOString().split('T')[0];
              if (h.completedDates.includes(dateStr)) streak++;
              else if (i > 0) break;
            }
            return streak;
          };
          return getStreak(b) - getStreak(a);
        }
        default:
          return 0;
      }
    });
    
    return result;
  }, [habits, filter, searchTerm, sortBy]);

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };

  const handleAdd = (habitData) => {
    addHabit(habitData);
  };

  const handleEdit = (habit) => {
    if (habit === null) {
      setEditingHabit(null);
    } else {
      setEditingHabit(habit);
      document.querySelector('.habit-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdate = (id, updatedData) => {
    updateHabit(id, updatedData);
    setEditingHabit(null);
  };

  return (
    <div className={`page home-page ${theme}`}>
      <header className="page-header">
        <h1>🎯 Мои привычки</h1>
        <p className="page-subtitle">Создавайте, отслеживайте и развивайте полезные привычки</p>
      </header>

      {/* Форма добавления/редактирования */}
      <section className="section form-section">
        <HabitForm 
          onAdd={handleAdd}
          onEdit={handleUpdate}
          editingHabit={editingHabit}
        />
      </section>

      {/* Поиск и фильтры */}
      <section className="section filter-section">
        <SearchFilter
          filter={filter}
          onFilterChange={setFilter}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </section>

      {/* Список привычек */}
      <section className="section list-section">
        <HabitList
          habits={filteredHabits}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
          onEdit={handleEdit}
          onClearHistory={(id) => {
            updateHabit(id, { completedDates: [] });
          }}
        />
      </section>
    </div>
  );
}

export default HomePage;