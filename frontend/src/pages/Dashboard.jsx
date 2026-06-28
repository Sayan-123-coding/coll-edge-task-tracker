import React, { useState, useEffect, useCallback } from 'react';
import { Spin, message, Modal, Input, Select } from 'antd';
import { FiSearch } from 'react-icons/fi';
import * as taskApi from '../api/taskApi';
import DashboardHeader from '../components/DashboardHeader';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import EditModal from '../components/EditModal';

const { confirm } = Modal;

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [count, setCount] = useState({ total: 0, pending: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [messageApi, contextHolder] = message.useMessage();

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (statusFilter) params.status = statusFilter;
      params.order = sortOrder;

      const response = await taskApi.getAllTasks(params);
      if (response.success) {
        setTasks(response.data.tasks);
        setCount(response.data.count);
      }
    } catch (error) {
      messageApi.error(
        error.response?.data?.message || 'Failed to fetch tasks'
      );
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter, sortOrder, messageApi]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (values) => {
    try {
      setFormLoading(true);
      const response = await taskApi.createTask(values);
      if (response.success) {
        messageApi.success('Task created successfully!');
        await fetchTasks();
        return true;
      }
    } catch (error) {
      const errors = error.response?.data?.errors;
      if (errors && errors.length > 0) {
        messageApi.error(errors.map((e) => e.message).join(', '));
      } else {
        messageApi.error(
          error.response?.data?.message || 'Failed to create task'
        );
      }
      return false;
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setEditModalVisible(true);
  };

  const handleUpdateTask = async (id, values) => {
    try {
      setEditLoading(true);
      const response = await taskApi.updateTask(id, values);
      if (response.success) {
        messageApi.success('Task updated successfully!');
        setEditModalVisible(false);
        setEditingTask(null);
        await fetchTasks();
      }
    } catch (error) {
      const errors = error.response?.data?.errors;
      if (errors && errors.length > 0) {
        messageApi.error(errors.map((e) => e.message).join(', '));
      } else {
        messageApi.error(
          error.response?.data?.message || 'Failed to update task'
        );
      }
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteClick = (task) => {
    confirm({
      title: 'Delete Task',
      content: `Are you sure you want to delete "${task.title}"? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      centered: true,
      onOk: async () => {
        try {
          const response = await taskApi.deleteTask(task._id);
          if (response.success) {
            messageApi.success('Task deleted successfully!');
            await fetchTasks();
          }
        } catch (error) {
          messageApi.error(
            error.response?.data?.message || 'Failed to delete task'
          );
        }
      },
    });
  };

  return (
    <div id="dashboard-page">
      {contextHolder}
      <DashboardHeader count={count} />

      <TaskForm onSubmit={handleCreateTask} loading={formLoading} />

      <div className="controls-bar fade-in" id="controls-bar">
        <Input
          className="search-input"
          placeholder="Search tasks..."
          prefix={<FiSearch style={{ color: '#6a6a8e' }} />}
          size="large"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          allowClear
          id="input-search"
        />
        <Select
          className="filter-select"
          size="large"
          value={statusFilter}
          onChange={(value) => setStatusFilter(value)}
          id="select-filter"
        >
          <Select.Option value="">All Tasks</Select.Option>
          <Select.Option value="Pending">Pending</Select.Option>
          <Select.Option value="Completed">Completed</Select.Option>
        </Select>
        <Select
          className="sort-select"
          placeholder="Sort by date"
          size="large"
          value={sortOrder}
          onChange={(value) => setSortOrder(value)}
          id="select-sort"
        >
          <Select.Option value="desc">Newest First</Select.Option>
          <Select.Option value="asc">Oldest First</Select.Option>
        </Select>
      </div>

      {loading ? (
        <div className="loading-container" id="loading-spinner">
          <Spin size="large" />
        </div>
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          loading={loading}
        />
      )}

      <EditModal
        visible={editModalVisible}
        task={editingTask}
        onClose={() => {
          setEditModalVisible(false);
          setEditingTask(null);
        }}
        onUpdate={handleUpdateTask}
        loading={editLoading}
      />
    </div>
  );
};

export default Dashboard;
