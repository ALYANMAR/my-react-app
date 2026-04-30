import React, { useState, useEffect } from 'react';

function ApiStatsView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchApiData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!response.ok) throw new Error('Ошибка сети');
        
        const user = await response.json();
   
        setData({
          userName: user.name,
          email: user.email,
          totalTasks: Math.floor(Math.random() * 60) + 20,
          completedTasks: Math.floor(Math.random() * 40) + 10,
          efficiency: Math.floor(Math.random() * 25) + 75,
          lastSync: new Date().toLocaleString('ru-RU')
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApiData();
  }, []);

  if (loading) {
    return (
      <div className="api-stats-placeholder">
        <div className="spinner"></div>
        <p>Загрузка данных с API...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="api-stats-placeholder error">
        <div className="icon">⚠️</div>
        <p>Не удалось загрузить данные</p>
        <small>{error}</small>
      </div>
    );
  }

  return (
    <div className="card api-stats-card">
      <h3>🌐 Внешняя аналитика (API)</h3>
      <div className="api-stats-grid">
        <div className="api-stat-item">
          <span className="api-stat-label">Пользователь</span>
          <span className="api-stat-value">{data.userName}</span>
        </div>
        <div className="api-stat-item">
          <span className="api-stat-label">Всего задач</span>
          <span className="api-stat-value">{data.totalTasks}</span>
        </div>
        <div className="api-stat-item">
          <span className="api-stat-label">Выполнено</span>
          <span className="api-stat-value">{data.completedTasks}</span>
        </div>
        <div className="api-stat-item">
          <span className="api-stat-label">Эффективность</span>
          <span className="api-stat-value">{data.efficiency}%</span>
        </div>
      </div>
      <div className="api-stats-footer">
        <small>📡 Источник: JSONPlaceholder API • Синхронизировано: {data.lastSync}</small>
      </div>
    </div>
  );
}

export default ApiStatsView;