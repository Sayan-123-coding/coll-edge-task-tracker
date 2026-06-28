import React from 'react';
import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ message = 'No tasks found', description = 'Create a new task to get started' }) => {
  return (
    <div className="empty-state fade-in" id="empty-state">
      <div className="empty-state-icon">
        <FiInbox />
      </div>
      <h3 className="empty-state-title">{message}</h3>
      <p className="empty-state-description">{description}</p>
    </div>
  );
};

export default EmptyState;
