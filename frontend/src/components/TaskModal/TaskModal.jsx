import { useState } from "react";
import "./taskModal.css";
import TaskDate from "../TaskSideBar/TaskFilter/date/TaskDate";
export default function taskModal({ mode, task, onClose, onSubmit }) {
  const [title, setTitle] = useState(task?.title || "");
  const [status, setStatus] = useState(task?.status || "open");
  const [description, setDescription] = useState(task?.description ?? "");
  const [priority, setPriority] = useState(task?.priority ?? "High");
  const [assigne, setAssigne] = useState(task?.assigne ?? "");
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");
  const [createdAt, setCreatedAt] = useState(task?.createdAt ?? "");
  const isEdit = mode === "edit";
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setError("");

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority: priority,
      status: status,
      assigne: assigne,
      dueDate: dueDate,
    };

    onSubmit(taskData);
  };

  return (
    <div className="modal-overlay">
      <div className="task-modal">
        <div className="modal-header">
          <h2>{isEdit ? "Edit task" : "Add task"}</h2>

          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
            {error && <p className="error-message">{error}</p>}
          </div>

          <div className="form-group">
            <label>Description</label>

            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
            />
          </div>
          <div className="form-group">
            <label>Assigne</label>

            <input
              type="text"
              value={assigne}
              onChange={(e) => setAssigne(e.target.value)}
              placeholder="Enter task assigne"
            />
          </div>
          <div className="form-group">
            <label>Priority</label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>DueDate</label>
          <TaskDate onChange={setDueDate}></TaskDate>
        </div>
        <div className="form-group">
          <label>Created At</label>
          <label>{createdAt}</label>
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="modal-button close-button"
            onClick={onClose}
          >
            Close
          </button>

          <button
            type="button"
            className={`modal-button ${
              isEdit ? "edit-modal-button" : "add-modal-button"
            }`}
            onClick={handleSubmit}
          >
            {isEdit ? "Edit" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
