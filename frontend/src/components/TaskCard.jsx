import React from 'react';
import { Button, Tooltip } from 'antd';
import { FiEdit2, FiTrash2, FiCalendar } from 'react-icons/fi';
import StatusBadge from './StatusBadge';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="task-card" id={`task-card-${task._id}`}>
      <div className="task-card-content">
        <h4 className="task-card-title">{task.title}</h4>
        {task.description && (
          <p className="task-card-description">{task.description}</p>
        )}
        <div className="task-card-meta">
          <StatusBadge status={task.status} />
          <span className="task-card-date">
            <FiCalendar size={12} />
            {formatDate(task.createdAt)}
          </span>
        </div>
      </div>
      <div className="task-card-actions">
        <Tooltip title="Edit Task">
          <Button
            type="default"
            icon={<FiEdit2 />}
            onClick={() => onEdit(task)}
            style={{ color: '#a29bfe', borderColor: '#2a2a5a' }}
            id={`btn-edit-${task._id}`}
          />
        </Tooltip>
        <Tooltip title="Delete Task">
          <Button
            type="default"
            danger
            icon={<FiTrash2 />}
            onClick={() => onDelete(task)}
            id={`btn-delete-${task._id}`}
          />
        </Tooltip>
      </div>
    </div>
  );
};

export default TaskCard;
