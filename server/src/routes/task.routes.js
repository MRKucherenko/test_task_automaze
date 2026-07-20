import { Router } from 'express';
import validate from '../middleware/validate.js';
import { joiToDoSchema } from '../model/toDoModel.js';
import addTask from '../controllers/addTask.js';
import getTask from '../controllers/getTask.js';
import updateTask from '../controllers/updateTask.js';
import deleteTask from '../controllers/deleteTask.js';

const taskRouter = Router();

taskRouter.post('/', validate(joiToDoSchema), addTask);
taskRouter.get('/', getTask);
taskRouter.patch('/:id', updateTask);
taskRouter.delete('/:id', deleteTask);

export default taskRouter;
