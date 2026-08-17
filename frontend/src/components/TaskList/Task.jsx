import EditButton from "../buttons/editButton/EditButton";
import DeleteButton from "../buttons/deleteButton/DeleteButton";
import "./task.css";

export default function task({ task, onEdit, onDelete }) {
  return (
    <tr>
      <td>
        <div className="task-actions">
          <EditButton onClick={() => onEdit(task)} />

          <DeleteButton handleDelete={() => onDelete(task.id)} />
        </div>
      </td>
      <td>{task.dueDate}</td>
      <td>{task.assignee}</td>
      <td>{task.status}</td>
      <td>{task.priority}</td>
      <td>{task.title}</td>
    </tr>
    // <div className="task-card">

    //     <div className="task-info">

    //         <h3>{task.title}</h3>

    //         <p>Description: {task.description}</p>

    //         <p>Severity: {task.severity}</p>

    //         <p>Status: {task.status}</p>
    //         <p>task: {task.task}</p>

    //         <p>Created At: {task.createdAt}</p>

    //         <p>Updated At: {task.updatedAt}</p>
    //     </div>

    //     <div className="task-actions">

    //         <EditButton
    //             onClick={() => onEdit(task)}
    //         />

    //         <DeleteButton
    //             handleDelete={() => onDelete(task.id)}
    //         />

    //     </div>

    // </div>
  );
}
