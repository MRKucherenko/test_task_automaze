import { toDo } from "../model/toDoModel.js";

const addTask = async (req, res) => {
  const {body} = req;

  const task = await toDo.create({...body});

    res.status(201).json({
    status: 201, 
    response: 'success',
    data: {
      result: task,
    }
  });
}

export default addTask;