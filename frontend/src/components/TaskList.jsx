import React from 'react';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

const TaskList = ({ tasks, onEdit, onDelete, loading }) => {
  if (!loading && tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="task-list" id="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
