import "./taskFilter.css";
import taskseverty from "./checkBox/severty/taskseverty";
import taskstatus from "./checkBox/status/taskstatus";
import taskDate from "./date/taskDate";
import tasksort from "./radioButton/tasksort";
export default function taskFilter({
  status,
  onChangeStatus,
  search,
  onChangeSearch,
  onChangePriority,
  priority,
}) {
  return (
    <div>
      <div className="service-search">
            <i className="bi bi-search"></i>

            <input
                type="text"
                value={search}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Search services..."
            />
        </div>
      <div className="task-filter">
        <label htmlFor="status-filter">Status</label>

        <select
          id="status-filter"
          value={status}
          onChange={(e) => onChangeStatus(e.target.value)}
        >
          <option value="">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
        </select>
      </div>
      <div className="task-filter">
        <label htmlFor="status-filter">Priority</label>

        <select
          id="status-filter"
          value={priority}
          onChange={(e) => onChangePriority(e.target.value)}
        >
          <option value="">All</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>
    </div>
  );
}
