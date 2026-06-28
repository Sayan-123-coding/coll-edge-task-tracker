import React from 'react';

const StatusBadge = ({ status }) => {
  const statusClass = status === 'Completed' ? 'completed' : 'pending';

  return (
    <span className={`status-badge ${statusClass}`} id={`badge-${statusClass}`}>
      <span className={`status-dot ${statusClass}`}></span>
      {status}
    </span>
  );
};

export default StatusBadge;
