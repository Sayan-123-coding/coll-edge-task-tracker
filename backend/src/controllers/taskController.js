const Task = require('../models/Task');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const catchAsync = require('../utils/catchAsync');

const getAllTasks = catchAsync(async (req, res) => {
  const { search, status, sortBy = 'createdAt', order = 'desc' } = req.query;

  const filter = {};

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  if (status && ['Pending', 'Completed'].includes(status)) {
    filter.status = status;
  }

  const sortOrder = order === 'asc' ? 1 : -1;
  const sortOptions = { [sortBy]: sortOrder };

  const tasks = await Task.find(filter).sort(sortOptions);

  const total = await Task.countDocuments();
  const pending = await Task.countDocuments({ status: 'Pending' });
  const completed = await Task.countDocuments({ status: 'Completed' });

  const response = new ApiResponse(200, 'Tasks retrieved successfully', {
    tasks,
    count: { total, pending, completed },
  });

  res.status(200).json(response);
});

const getTaskById = catchAsync(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  const response = new ApiResponse(200, 'Task retrieved successfully', task);
  res.status(200).json(response);
});

const createTask = catchAsync(async (req, res) => {
  const { title, description, status } = req.body;

  const task = await Task.create({ title, description, status });

  const response = new ApiResponse(201, 'Task created successfully', task);
  res.status(201).json(response);
});

const updateTask = catchAsync(async (req, res) => {
  const { title, description, status } = req.body;

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { title, description, status },
    { new: true, runValidators: true }
  );

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  const response = new ApiResponse(200, 'Task updated successfully', task);
  res.status(200).json(response);
});

const deleteTask = catchAsync(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  const response = new ApiResponse(200, 'Task deleted successfully', task);
  res.status(200).json(response);
});

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
