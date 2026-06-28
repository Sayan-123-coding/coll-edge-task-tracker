import React from 'react';
import { Form, Input, Select, Button } from 'antd';
import { FiPlus, FiEdit3 } from 'react-icons/fi';

const { TextArea } = Input;
const { Option } = Select;

const TaskForm = ({ onSubmit, loading = false, initialValues = null, isEdit = false }) => {
  const [form] = Form.useForm();

  const handleFinish = async (values) => {
    const success = await onSubmit(values);
    if (success && !isEdit) {
      form.resetFields();
    }
  };

  return (
    <div className="task-form-card fade-in" id="task-form-card">
      <h3 className="task-form-title">
        <span className="task-form-title-icon">
          {isEdit ? <FiEdit3 /> : <FiPlus />}
        </span>
        {isEdit ? 'Edit Task' : 'Create New Task'}
      </h3>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={initialValues || { status: 'Pending' }}
        id="task-form"
      >
        <Form.Item
          name="title"
          label="Task Title"
          rules={[
            { required: true, message: 'Please enter a task title' },
            { min: 3, message: 'Title must be at least 3 characters' },
            { max: 100, message: 'Title cannot exceed 100 characters' },
          ]}
        >
          <Input
            placeholder="Enter task title..."
            size="large"
            id="input-title"
          />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[
            { max: 500, message: 'Description cannot exceed 500 characters' },
          ]}
        >
          <TextArea
            placeholder="Enter task description (optional)..."
            rows={3}
            showCount
            maxLength={500}
            id="input-description"
          />
        </Form.Item>

        <Form.Item name="status" label="Status">
          <Select size="large" id="select-status">
            <Option value="Pending">Pending</Option>
            <Option value="Completed">Completed</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            icon={isEdit ? <FiEdit3 /> : <FiPlus />}
            block
            id="btn-submit-task"
          >
            {isEdit ? 'Update Task' : 'Create Task'}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default TaskForm;
