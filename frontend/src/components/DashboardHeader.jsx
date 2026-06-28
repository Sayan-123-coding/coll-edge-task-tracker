import React from 'react';
import { FiList, FiClock, FiCheckCircle } from 'react-icons/fi';

const DashboardHeader = ({ count }) => {
  const { total = 0, pending = 0, completed = 0 } = count;

  return (
    <div className="dashboard-header fade-in" id="dashboard-header">
      <h1 className="dashboard-title">Task Dashboard</h1>
      <p className="dashboard-subtitle">
        Manage and track your tasks efficiently
      </p>

      <div className="stats-grid" id="stats-grid">
        <div className="stat-card total" id="stat-total">
          <div className="stat-card-icon">
            <FiList />
          </div>
          <div className="stat-card-label">Total Tasks</div>
          <div className="stat-card-value">{total}</div>
        </div>

        <div className="stat-card pending" id="stat-pending">
          <div className="stat-card-icon">
            <FiClock />
          </div>
          <div className="stat-card-label">Pending</div>
          <div className="stat-card-value">{pending}</div>
        </div>

        <div className="stat-card completed" id="stat-completed">
          <div className="stat-card-icon">
            <FiCheckCircle />
          </div>
          <div className="stat-card-label">Completed</div>
          <div className="stat-card-value">{completed}</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
