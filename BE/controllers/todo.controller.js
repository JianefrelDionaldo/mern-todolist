import Todo from "../models/todo.schema.js";

// * Get All Todos
const getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: `Error fetching todos ${error.message}` });
    return next(error);
  }
};

// * New Todo
const createTodo = async (req, res, next) => {
  const todo = new Todo({
    text: req.body.text,
  });
  try {
    const savedNewTodo = await todo.save();
    res.status(201).json(savedNewTodo);
    return next();
  } catch (error) {
    res.status(400).json({ message: `Error creating todo ${error.message}` });
    return next(error);
  }
};

// * Update Todo (text and/or completed)
const updateTodo = async (req, res, next) => {
  const { id } = req.params;
  const { text, completed } = req.body;
  try {
    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    if (text === undefined && completed === undefined) {
      return res.status(400).json({ message: "No fields to update" });
    }
    if (text !== undefined) {
      todo.text = text;
    }
    if (completed !== undefined) {
      todo.completed = completed;
    }
    const updatedTodo = await todo.save();
    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(400).json({ message: `Error updating todo ${error.message}` });
    return next(error);
  }
  return next();
};

// * Delete Todo
const deleteTodo = async (req, res, next) => {
  const { id } = req.params;
  try {
    const deletedTodo = await Todo.findByIdAndDelete(id);
    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: `Error deleting todo ${error.message}` });
    return next(error);
  }
};

export { getTodos, createTodo, updateTodo, deleteTodo };
