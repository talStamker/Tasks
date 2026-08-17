const tasks = require("../data/tasks");

const gettasks = (req, res) => {
    const { search, status, priority } = req.query;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    let result = tasks;

    if (status) {
        result = result.filter(task =>
            task.status.toLowerCase() === status.toLowerCase()
        );
    }

    if (search) {
        result = result.filter(task =>
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description.toLowerCase().includes(search.toLowerCase()) ||
            task.assigne.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (priority) {
        result = result.filter(task =>
            task.priority.toLowerCase() === priority.toLowerCase()
        );
    }

    // מספר המשימות הכולל אחרי הסינון
    const total = result.length;

    // מספר העמודים
    const totalPages = Math.ceil(total / limit);

    // מאיפה להתחיל לקחת משימות
    const startIndex = (page - 1) * limit;

    // המשימות של העמוד הנוכחי
    const paginatedTasks = result.slice(
        startIndex,
        startIndex + limit
    );

    res.json({
        tasks: paginatedTasks,
        page,
        limit,
        total,
        totalPages
    });
};

const gettaskById = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  res.json(task);
};

const createtask = (req, res) => {
  const { title, description, priority, status, assigne, dueDate } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Name is required",
    });
  }

  const now = new Date();

  const date = now.toISOString().slice(0, 19);
  const newtask = {
    id: tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1,
    title,
    description,
    priority,
    status,
    assigne,
    dueDate,
    createdAt: date,
  };

  tasks.push(newtask);

  res.status(201).json(newtask);
};

const updatetask = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  const { title, description, priority, status, assigne, dueDate } = req.body;

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (priority !== undefined) task.priority = priority;
  if (status !== undefined) task.status = status;
  if (assigne !== undefined) task.assigne = assigne;
  if (dueDate !== undefined) task.dueDate = dueDate;
  res.json(task);
};

const deletetask = (req, res) => {
  const id = Number(req.params.id);

  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  const deleted = tasks.splice(index, 1)[0];

  res.json(deleted);
};

module.exports = {
  gettasks,
  gettaskById,
  createtask,
  updatetask,
  deletetask,
};
