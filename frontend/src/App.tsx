import { useEffect, useState } from "react";
import {
  getEmployees,
  getTasks,
  updateTaskStatus,
} from "@/lib/api";

import { EmployeeSelect } from "./components/ui/EmployeeSelect";
import { TaskCard } from "./components/ui/TaskCard";
import { CreateTaskModal } from "./components/ui/CreateTaskModal";
import { CreateEmployeeModal } from "./components/ui/CreateEmployeeModal";
import { TaskTimeline } from "./components/ui/TaskTimeline";
import { EditTaskModal } from "./components/ui/EditTaskModal";

type Task = {
  id: string;
  title: string;
  description?: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority?: "LOW" | "MEDIUM" | "HIGH";
  employeeId: string;
  subtasks?: {
    id: string;
    title: string;
    completed: boolean;
  }[];
};

export default function App() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedEmployee, setSelectedEmployee] =
    useState<string>("");

  const [tasks, setTasks] = useState<Task[]>([]);
  const [draggedTask, setDraggedTask] =
    useState<Task | null>(null);

  const [isCreateOpen, setIsCreateOpen] =
    useState(false);

  const [isEmployeeOpen, setIsEmployeeOpen] = useState(false);

  // -------------------------
  // LOAD EMPLOYEES
  // -------------------------
  useEffect(() => {
    getEmployees().then(setEmployees);
  }, []);

  useEffect(() => {
    const handler = () => {
      refreshTasks();
    };

    window.addEventListener("refreshTasks", handler);

    return () => {
      window.removeEventListener("refreshTasks", handler);
    };
  }, [selectedEmployee]);

  // -------------------------
  // LOAD TASKS
  // -------------------------
  useEffect(() => {
    loadTasks();
  }, [selectedEmployee]);

  async function loadTasks() {
    if (!selectedEmployee) {
      setTasks([]);
      return;
    }

    const data = await getTasks(selectedEmployee);
    setTasks(data);
  }

  async function refreshTasks() {
    if (!selectedEmployee) return;
    const data = await getTasks(selectedEmployee);
    setTasks(data);
  }

  // -------------------------
  // REFRESH EMPLOYEES
  // -------------------------
  async function refreshEmployees() {
    const data = await getEmployees();
    setEmployees(data);
  }

  // -------------------------
  // DRAG & DROP
  // -------------------------
  function handleDragStart(task: Task) {
    setDraggedTask(task);
  }

  async function handleDrop(status: string) {
    if (!draggedTask) return;

    await updateTaskStatus(draggedTask.id, status);

    await loadTasks();
    setDraggedTask(null);
  }

  const columns = ["TODO", "IN_PROGRESS", "DONE"];

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Task Manager
        </h1>

        <div className="flex gap-2">

          <button
            onClick={() => setIsEmployeeOpen(true)}
            className="px-3 py-1 text-sm bg-gray-700 text-white rounded"
          >
            + Add Employee
          </button>

          <button
            disabled={!selectedEmployee}
            onClick={() => setIsCreateOpen(true)}
            className="px-3 py-1 text-sm bg-black text-white rounded disabled:opacity-50"
          >
            + Add Task
          </button>

        </div>
      </div>

      {/* EMPLOYEE SELECT */}
      <EmployeeSelect
        employees={employees}
        selectedEmployee={selectedEmployee}
        onChange={setSelectedEmployee}
      />

      {/* 📅 TIMELINE VIEW (NEW) */}
      {selectedEmployee && (
        <TaskTimeline
          tasks={tasks}
          onSelectTask={(task) => setEditingTask(task)}
        />
      )}

      {/* BOARD */}
      <div className="grid grid-cols-3 gap-4">
        {columns.map((status) => (
          <div
            key={status}
            className="bg-gray-50 p-3 rounded min-h-[200px]"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(status)}
          >
            <h2 className="font-semibold mb-3">
              {status}
            </h2>

            <div className="space-y-3">
              {tasks
                .filter((t) => t.status === status)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDragStart={handleDragStart}
                    onDeleted={refreshTasks}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* CREATE TASK MODAL */}
      <CreateTaskModal
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={refreshTasks}
        employeeId={selectedEmployee}
      />

      {/* CREATE EMPLOYEE MODAL */}
      <CreateEmployeeModal
        open={isEmployeeOpen}
        onClose={() => setIsEmployeeOpen(false)}
        onCreated={refreshEmployees}
      />

      {/* EDIT FROM TIMELINE */}
      {editingTask && (
        <EditTaskModal
          open={!!editingTask}
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onUpdated={refreshTasks}
        />
      )}

    </div>
  );
}