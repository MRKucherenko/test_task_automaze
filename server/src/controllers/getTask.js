import { toDo } from "../model/toDoModel.js";

const getTask = async (req, res) => {
  const { search = '', status = 'all', sortBy = '', order = ''} = req.query;

  const allTask = await toDo.find({});

  const task = allTask
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) => {
      if (status === 'done') {
        return task.done === true;
      }

      if (status === 'undone') {
        return task.done === false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        if (order === 'desc') {
          return b.priority - a.priority;
        }

        return a.priority - b.priority;
      }

      return 0;
    });

  res.status(200).json({
    status: 200,
    data: task,
    total: task.length,
  });
};

export default getTask;