const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const {
  createTaskValidator,
  updateTaskValidator,
  idParamValidator,
} = require('../validators/taskValidator');
const validate = require('../middleware/validate');

router
  .route('/')
  .get(getAllTasks)
  .post(createTaskValidator, validate, createTask);

router
  .route('/:id')
  .get(idParamValidator, validate, getTaskById)
  .put(idParamValidator, updateTaskValidator, validate, updateTask)
  .delete(idParamValidator, validate, deleteTask);

module.exports = router;
