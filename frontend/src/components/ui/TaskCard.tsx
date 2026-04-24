import { useState } from "react";
import { toggleSubtask, deleteTask, deleteSubtask } from "@/lib/api";
import { EditTaskModal } from "./EditTaskModal";

type Subtask = {
  id: string;
  title: string;
  completed: boolean;
};

type Task = {
  id: string;
  title: string;
  status: string;
  priority?: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string | null;
  subtasks?: Subtask[];
};

type Props = {
  task: Task;
  onDragStart: (task: Task) => void;
  onUpdated?: () => void;
  onDeleted?: () => void;
};

export function TaskCard({
  task,
  onDragStart,
  onUpdated,
  onDeleted,
}: Props) {

  const [isEditOpen, setIsEditOpen] = useState(false);

  // -------------------------
  // TOGGLE SUBTASK
  // -------------------------
  async function handleToggleSubtask(
    subtaskId: string,
    completed: boolean
  ) {
    try {
      await toggleSubtask(
        task.id,
        subtaskId,
        completed
      );

      window.dispatchEvent(new Event("refreshTasks"));
    } catch (err) {
      console.error("SUBTASK ERROR:", err);
    }
  }

  // -------------------------
  // DELETE TASK
  // -------------------------
  async function handleDelete(e: React.MouseEvent) {
    e.stopPropagation();

    try {
      await deleteTask(task.id);
      onDeleted?.();
    } catch (err) {
      console.error("DELETE TASK ERROR:", err);
    }
  }

  // -------------------------
  // DELETE SUBTASK (NEW)
  // -------------------------
  async function handleDeleteSubtask(
    e: React.MouseEvent,
    subtaskId: string
  ) {
    e.stopPropagation();

    try {
      await deleteSubtask(task.id, subtaskId);
      window.dispatchEvent(new Event("refreshTasks"));
    } catch (err) {
      console.error("DELETE SUBTASK ERROR:", err);
    }
  }

  return (
    <div
      draggable
      onDragStart={() => onDragStart(task)}
      className="bg-white border rounded p-3 shadow-sm space-y-2"
    >

      {/* TITLE + ACTIONS */}
      <div className="flex justify-between items-center">

        <div className="font-semibold">
          {task.title}
        </div>

        <div className="flex gap-2">

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsEditOpen(true);
            }}
            className="text-xs text-blue-500 hover:text-blue-700"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="text-xs text-red-500 hover:text-red-700"
          >
            Delete
          </button>

        </div>
      </div>

      {/* PRIORITY + DUE DATE */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          Priority:{" "}
          <span
            className={
              task.priority === "HIGH"
                ? "text-red-500 font-semibold"
                : task.priority === "MEDIUM"
                ? "text-yellow-500 font-semibold"
                : "text-green-600 font-semibold"
            }
          >
            {task.priority ?? "LOW"}
          </span>
        </span>

        <span>
          Due:{" "}
          {task.dueDate
            ? new Date(task.dueDate).toLocaleDateString()
            : "—"}
        </span>
      </div>

      {/* SUBTASKS */}
      {task.subtasks?.length ? (
        <div className="space-y-2 pt-1">
          {task.subtasks.map((sub) => (
            <label
              key={sub.id}
              className="flex items-center justify-between text-sm gap-2"
              onClick={(e) => e.stopPropagation()}
            >

              {/* LEFT SIDE */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={sub.completed}
                  onChange={() =>
                    handleToggleSubtask(
                      sub.id,
                      !sub.completed
                    )
                  }
                />

                <span
                  className={
                    sub.completed
                      ? "line-through text-gray-400"
                      : ""
                  }
                >
                  {sub.title}
                </span>
              </div>

              {/* DELETE SUBTASK BUTTON (NEW) */}
              <button
                onClick={(e) =>
                  handleDeleteSubtask(e, sub.id)
                }
                className="text-xs text-red-400 hover:text-red-600"
              >
                ✕
              </button>

            </label>
          ))}
        </div>
      ) : (
        <div className="text-xs text-gray-400">
          No subtasks
        </div>
      )}

      {/* EDIT MODAL */}
      <EditTaskModal
        open={isEditOpen}
        task={task}
        onClose={() => setIsEditOpen(false)}
        onUpdated={() => {
          onUpdated?.();
          window.dispatchEvent(new Event("refreshTasks"));
        }}
      />

    </div>
  );
}