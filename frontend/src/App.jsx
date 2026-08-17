import { useEffect, useState } from "react";

import { gettasks, createtask, updatetask, deletetask } from "./api/tasksApi";

import TaskList from "./components/taskList/taskList";
 import Tasksidebar from "./components/tasksideBar/Tasksidebar";
import AddtaskModal from "./components/taskModal/add/AddtaskModal";
import EdittaskModal from "./components/taskModal/edit/EdittaskModal";

import "./App.css";

function App() {
  // All tasks displayed on the screen
  const [tasks, settasks] = useState([]);

  // Search + filter
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    page: 1,
    limit: 5,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 5,
    total: 0,
    totalPages: 1,
  });

  // Add modal
  const [showAddModal, setShowAddModal] = useState(false);

  // Edit modal
  const [showEditModal, setShowEditModal] = useState(false);

  // task currently being edited
  const [selectedtask, setSelectedtask] = useState(null);

  // Error message
  const [error, setError] = useState("");

  // =========================
  // GET tasks
  // =========================

  useEffect(() => {
    loadtasks();
  }, [filters]);

  async function loadtasks() {
    try {
      setError("");

      const data = await gettasks(
        filters.search,
        filters.status,
        filters.priority,
        filters.page,
        filters.limit,
      );
 console.log("FILTERS:", filters);
      settasks(data.tasks);

      setPagination({
        page: data.page,
        limit: data.limit,
        total: data.total,
        totalPages: data.totalPages,
      });
    } catch (error) {
      console.error(error);

      setError("Failed to load tasks ");
    }
  }

  // =========================
  // ADD
  // =========================

  function openAddModal() {
    setShowAddModal(true);
  }

  function closeAddModal() {
    setShowAddModal(false);
  }

  async function handleAddtask(newtask) {
    try {
      setError("");

      await createtask(newtask);

      setShowAddModal(false);

      // Load the list again with the current search/filter
      await loadtasks();
    } catch (error) {
      console.error(error);

      setError("Failed to add task");
    }
  }

  // =========================
  // EDIT
  // =========================

  function openEditModal(task) {
    setSelectedtask(task);

    setShowEditModal(true);
  }

  function closeEditModal() {
    setShowEditModal(false);

    setSelectedtask(null);
  }

  async function handleEdittask(updatedtask) {
    try {
      setError("");

      await updatetask(selectedtask.id, updatedtask);

      setShowEditModal(false);

      setSelectedtask(null);

      // Load updated list
      await loadtasks();
    } catch (error) {
      console.error(error);

      setError("Failed to update task");
    }
  }

  // =========================
  // DELETE
  // =========================

  async function handleDeletetask(id) {
    try {
      setError("");

      await deletetask(id);

      // Remove it immediately from the displayed list
      settasks((currenttasks) => currenttasks.filter((task) => task.id !== id));
    } catch (error) {
      console.error(error);

      setError("Failed to delete task");
    }
  }

  // =========================
  // RENDER 
  // =========================

  return (
    <div className="app">
      <Tasksidebar
    onFilterChange={(newFilters) => {
        setFilters((prev) => ({
            ...prev,
            ...newFilters,
            page: 1,
        }));
    }}
/>
      <main className="main-content">
        <TaskList
          tasks={tasks}
          onAdd={openAddModal}
          onEdit={openEditModal}
          onDelete={handleDeletetask}
          onPage={setFilters}
          isError={error}
          pagination={pagination}
        />
      </main>

      {/* </div>  */}

      {showAddModal && (
        <AddtaskModal onClose={closeAddModal} onAdd={handleAddtask} />
      )}

      {showEditModal && selectedtask && (
        <EdittaskModal
          task={selectedtask}
          onClose={closeEditModal}
          onEdit={handleEdittask}
        />
      )}
    </div>
  );
}

export default App;
