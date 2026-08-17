import { useState } from "react";
import "./TasksideBar.css";
import TaskFilter from "./TaskFilter/TaskFilter";

export default function TasksideBar({ onFilterChange }) {
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const handleSearchChange = (value) => {
    setSearch(value);

    onFilterChange({
      search: value,
      status: status,
      priority: priority
    });
  };
  const handleStatusChange = (value) => {
    setStatus(value);

    onFilterChange({
      search: search,
      status: value,
      priority: priority
    });
  };
  const handlePriorityChange = (value) => {
    setPriority(value);

    onFilterChange({
      search: search,
      status: status,
      priority: value
    });
  };


  const clearFilters = () => {
    setSearch("");
    setStatus("");
    setPriority("");
    
    onFilterChange({
      search: "",
      status: "",
      priority: ""
    });
  };

  return (
    <aside className="task-sidebar">
      <h3>Filters</h3>
      <div className="sidebar-section">
        <TaskFilter
          status={status}
          onChangeStatus={handleStatusChange}
          search={search}
          onChangeSearch={handleSearchChange}
          onChangePriority={handlePriorityChange}
          priority={priority}
        />
      </div>

      <button
        type="button"
        className="clear-filters-button"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </aside>
  );
}
