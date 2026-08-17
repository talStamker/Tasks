import React from "react";
import "./TaskList.css";
import Task from "./task";
import AddButton from "../buttons/addButton/AddButton";

export default function taskList({
  tasks,
  onAdd,
  onEdit,
  onDelete,
  isError,
  onPage,
  pagination,
}) {
  if (isError) {
    return <div>{isError}</div>;
  }

  return (
    <section className="task-list-section">
      <div className="task-list-container">
        <div>
          <h2>tasks </h2>

          <AddButton onClick={onAdd} />
        </div>
        <div className="task-list-scroll">
          <table>
            <thead>
              <tr>
                <th>Actions</th>
                <th>Due Date</th>
                <th>Assignee</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Title</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(tasks) && tasks.length > 0 ? (
                tasks.map((task) => (
                  <Task
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan="6">No tasks</td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="pagination">
            <button
              onClick={() =>
                onPage((prev) => ({
                  ...prev,
                  page: prev.page - 1,
                }))
              }
              disabled={pagination.page === 1}
            >
              Previous
            </button>

            <span>
              Page {pagination.page} of {pagination.totalPages}
            </span>

            <button
              onClick={() =>
                onPage((prev) => ({
                  ...prev,
                  page: prev.page + 1,
                }))
              }
              disabled={pagination.page === pagination.totalPages}
            >
              Next
            </button>
          </div>
          <div className="task-summary">
            <span>Total: {pagination.total}</span>
            <span>
              Open:{" "}
              {tasks.filter((task) => task.status === "Open").length}
            </span>
            <span>
              In Progress:{" "}
              {tasks.filter((task) => task.status === "In Progress").length}
            </span>
            <span>
              High Priority: {tasks.filter((task) => task.priority === "High").length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
