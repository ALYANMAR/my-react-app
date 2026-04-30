
import React, { useMemo } from 'react';
import HabitStats from '../components/HabitStats.jsx';
import WeeklyView from '../components/WeeklyView.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import ApiStatsView from '../components/ApiStatsView.jsx';

function StatsPage({ habits }) {
  const { theme } = useTheme();

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };

  const statsData = useMemo(() => {
  const today = new Date().toISOString().split('T')[0];
  
  return habits.map(habit => {
    // Расчёт streak
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date();
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];
      if (habit.completedDates.includes(dateStr)) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    const weekDays = getLast7Days();
    const completedThisWeek = weekDays.filter(d => 
      habit.completedDates.includes(d)
    ).length;
 
    const goal = habit.goal || 7; 
    const progress = goal > 0 
      ? Math.min(100, Math.round((completedThisWeek / goal) * 100))
      : 0;
    
    return {
      ...habit,
      streak,
      progress,
      completedToday: habit.completedDates.includes(today),
      completedThisWeek 
    };
  });
}, [habits]);

  const summary = useMemo(() => {
    const total = statsData.length;
    const completedToday = statsData.filter(h => h.completedToday).length;

    const avgProgress = total > 0 
      ? Math.round(statsData.reduce((sum, h) => sum + (h.progress || 0), 0) / total) 
      : 0;
      
    const totalStreak = statsData.reduce((sum, h) => sum + (h.streak || 0), 0);
    
    return { total, completedToday, avgProgress, totalStreak };
  }, [statsData]);

  return (
    <div className={`page stats-page ${theme}`}>
      <header className="page-header">
        <h1>📈 Статистика</h1>
        <p className="page-subtitle">Анализируйте свой прогресс и достижения</p>
      </header>

      {/* Сводные карточки */}
      <section className="section summary-section">
        <div className="stats-grid">
          <StatCard 
            value={summary.total} 
            label="Всего привычек" 
            icon="📋"
            color="#667eea"
          />
          <StatCard 
            value={summary.completedToday} 
            label="Выполнено сегодня" 
            icon="✅"
            color="#43e97b"
          />
          <StatCard 
            value={`${summary.avgProgress}%`} 
            label="Средний прогресс" 
            icon="📊"
            color="#fa709a"
          />
          <StatCard 
            value={summary.totalStreak} 
            label="Дней подряд" 
            icon="🔥"
            color="#fee140"
          />
        </div>
      </section>

      <section className="section">
        <ApiStatsView />
      </section>

      {/* Детальная статистика по категориям */}
      <section className="section">
        <HabitStats habits={statsData} />
      </section>

      {/* Недельный календарь */}
      <section className="section">
        <WeeklyView habits={statsData} />
      </section>

      {/* Пустое состояние */}
      {habits.length === 0 && (
        <div className="empty-state stats-empty">
          <div className="empty-icon">📭</div>
          <h3>Нет данных для отображения</h3>
          <p>Добавьте привычки на главной странице, чтобы увидеть статистику</p>
          <a href="/" className="btn btn-primary">Перейти к привычкам</a>
        </div>
      )}
    </div>
  );
}

function StatCard({ value, label, icon, color }) {
  return (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-icon" style={{ backgroundColor: `${color}20` }}>
        {icon}
      </div>
      <div className="stat-content">
        <div className="stat-value" style={{ color }}>{value || 0}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export default StatsPage;