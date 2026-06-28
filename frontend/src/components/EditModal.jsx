import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, Button } from 'antd';
import { FiEdit3 } from 'react-icons/fi';

const { TextArea } = Input;
const { Option } = Select;

const EditModal = ({ visible, task, onClose, onUpdate, loading }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (task && visible) {
      form.setFieldsValue({
        title: task.title,
        description: task.description,
        status: task.status,
      });
    }
  }, [task, visible, form]);

  const handleFinish = async (values) => {
    await onUpdate(task._id, values);
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiEdit3 style={{ color: '#a29bfe' }} />
          Edit Task
        </span>
      }
      open={visible}
      onCancel={handleCancel}
      footer={null}
      destroyOnClose
      centered
      width={520}
      id="edit-modal"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        style={{ marginTop: 16 }}
        id="edit-form"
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
          <Input placeholder="Enter task title..." size="large" id="edit-input-title" />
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
            id="edit-input-description"
          />
        </Form.Item>

        <Form.Item name="status" label="Status">
          <Select size="large" id="edit-select-status">
            <Option value="Pending">Pending</Option>
            <Option value="Completed">Completed</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <Button size="large" onClick={handleCancel} id="btn-cancel-edit">
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              icon={<FiEdit3 />}
              id="btn-update-task"
            >
              Update Task
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditModal;
