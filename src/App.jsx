
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext.jsx';
import HomePage from './pages/HomePage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import './App.css';


function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: '🏠 Привычки', icon: '🎯' },
    { path: '/stats', label: '📊 Статистика', icon: '📈' }
  ];

  return (
    <nav className={`main-nav ${theme}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">✨</span>
          <span className="logo-text">HabitForm</span>
        </Link>
        
        <div className="nav-links">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </div>
        
        <button 
          onClick={toggleTheme} 
          className="theme-toggle"
          aria-label="Переключить тему"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
}

function App() {
  const defaultHabits = [
    {
      id: 1,
      name: '💧 Пить 2 литра воды',
      completedDates: [],
      color: '#3498db',
      goal: 7,
      category: 'health',
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      name: '📚 Читать 30 минут',
      completedDates: [],
      color: '#9b59b6',
      goal: 5,
      category: 'learning',
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      name: '🏃 Утренняя пробежка',
      completedDates: [],
      color: '#2ecc71',
      goal: 6,
      category: 'health',
      createdAt: new Date().toISOString()
    },
    {
      id: 4,
      name: '🧘 Медитация',
      completedDates: [],
      color: '#e74c3c',
      goal: 7,
      category: 'mindfulness',
      createdAt: new Date().toISOString()
    }
  ];

  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('myHabits');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Ошибка парсинга:', e);
        return defaultHabits;
      }
    }
    return defaultHabits;
  });

  useEffect(() => {
    localStorage.setItem('myHabits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    const syncWithAPI = async () => {
      try {
        console.log('Синхронизация с сервером...');
      } catch (error) {
        console.warn('API недоступен, используем localStorage', error);
      }
    };
    if (navigator.onLine) {
      syncWithAPI();
    }
  }, []);

  const addHabit = (newHabit) => {
    const habitWithId = {
      ...newHabit,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      completedDates: newHabit.completedDates || []
    };
    setHabits(prev => [...prev, habitWithId]);
  };

  const deleteHabit = (id) => {
    if (window.confirm('Удалить эту привычку?')) {
      setHabits(prev => prev.filter(h => h.id !== id));
    }
  };

  const toggleHabit = (id, specificDate = null) => {
    const dateToToggle = specificDate || new Date().toISOString().split('T')[0];
      setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        const isCompleted = habit.completedDates.includes(dateToToggle);
        return {
          ...habit,
          completedDates: isCompleted
            ? habit.completedDates.filter(d => d !== dateToToggle)
            : [...habit.completedDates, dateToToggle]
        };
      }
      return habit;
    }));
  };

  const updateHabit = (id, updatedData) => {
    setHabits(prev => prev.map(habit => 
      habit.id === id ? { ...habit, ...updatedData } : habit
    ));
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route 
                path="/" 
                element={
                  <HomePage 
                    habits={habits}
                    addHabit={addHabit}
                    deleteHabit={deleteHabit}
                    toggleHabit={toggleHabit}
                    updateHabit={updateHabit}
                  />
                } 
              />
              <Route 
                path="/stats" 
                element={<StatsPage habits={habits} />} 
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;