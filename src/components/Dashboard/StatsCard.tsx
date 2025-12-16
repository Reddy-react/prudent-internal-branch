import React from 'react';
import '../../styles/StatsCard.css';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: string;
  trend?: string;
  color?: 'primary' | 'success' | 'warning' | 'danger';
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, color = 'primary' }) => {
  return (
    <div className={`stats-card stats-card-${color}`}>
      <div className="stats-card-header">
        <span className="stats-card-title">{title}</span>
        {icon && <span className="stats-card-icon">{icon}</span>}
      </div>
      <div className="stats-card-value">{value}</div>
      {trend && <div className="stats-card-trend">{trend}</div>}
    </div>
  );
};

export default StatsCard;
