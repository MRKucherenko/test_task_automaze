import { toDo } from "../model/toDoModel.js";
import customError from "../helpers/customError.js";

const deleteTask = async (req, res) => {
  const { id } = req.params;

  const taskToDelete = await toDo.findOneAndDelete({
    _id: id
  });

  if(!taskToDelete) {
    throw customError(`Task with id = ${id} Not Found`, 404);
  }

    res.status(200).json({
    status: 200,
    data: taskToDelete,
  });
}

export default deleteTask;
