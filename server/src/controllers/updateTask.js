import { toDo } from "../model/toDoModel.js";
import customError from '../helpers/customError.js';

const updateTask = async (req, res) => {
  const { body } = req;
  const { id } = req.params;

  const taskToUpdate = await toDo.findOneAndUpdate({
    _id: id,
  },
  body,
  {
    new: true,
    runValidators: true,
  }
  );

  if (!taskToUpdate) {
    throw customError('Task not found', 404);
  }

    res.status(200).json({
    status: 200,
    data: taskToUpdate,
  });
}

export default updateTask;
