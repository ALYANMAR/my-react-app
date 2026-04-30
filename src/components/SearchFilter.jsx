import React from 'react';

function SearchFilter({ filter, onFilterChange, searchTerm, onSearchChange, sortBy, onSortChange }) {
  return (
    <div className="search-filter">
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Поиск по привычкам..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)} 
          className="search-input"
        />
      </div>
      
      <div className="filter-group">
        <select
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="all">Все привычки</option>
          <option value="health">🏃 Здоровье</option>
          <option value="learning">📚 Обучение</option>
          <option value="productivity">⚡ Продуктивность</option>
          <option value="mindfulness">🧘 Осознанность</option>
          <option value="hobby">🎨 Хобби</option>
        </select>
        
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="filter-select"
        >
          <option value="name">По названию</option>
          <option value="created">По дате создания</option>
          <option value="progress">По прогрессу</option>
          <option value="streak">По серии дней</option>
        </select>
      </div>
    </div>
  );
}

export default SearchFilter;