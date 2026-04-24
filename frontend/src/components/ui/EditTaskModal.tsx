import { useEffect, useState } from "react";
import { updateTask } from "@/lib/api";

type Subtask = {
  id: string;
  title: string;
  completed: boolean;
};

type Task = {
  id: string;
  title: string;
  description?: string;
  priority?: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string | null;
  subtasks?: Subtask[];
};

type Props = {
  open: boolean;
  task: Task;
  onClose: () => void;
  onUpdated?: () => void;
};

export function EditTaskModal({
  open,
  task,
  onClose,
  onUpdated,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] =
    useState<"LOW" | "MEDIUM" | "HIGH">("LOW");
  const [dueDate, setDueDate] = useState("");

  // ✅ SUBTASK STATE
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [newSubtask, setNewSubtask] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      setPriority(task.priority || "LOW");
      setDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
      setSubtasks(task.subtasks || []);
    }
  }, [task, open]);

  if (!open) return null;

  // -------------------------
  // ADD SUBTASK (LOCAL ONLY FOR NOW)
  // -------------------------
  function handleAddSubtask() {
    if (!newSubtask.trim()) return;

    setSubtasks((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        title: newSubtask,
        completed: false,
      },
    ]);

    setNewSubtask("");
  }

  async function handleSave() {
    try {
      await updateTask(task.id, {
        title,
        description,
        priority,
        dueDate: dueDate
          ? new Date(dueDate).toISOString()
          : null,

        // ⚠️ NOTE: backend must support this
        subtasks: subtasks.map((s) => ({
          title: s.title,
          completed: s.completed,
        })),
      });

      onUpdated?.();
      onClose();
    } catch (err) {
      console.error("UPDATE TASK FAILED:", err);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-4 rounded w-[420px] space-y-3">

        {/* TITLE */}
        <input
          className="border p-2 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        {/* DESCRIPTION */}
        <textarea
          className="border p-2 w-full"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          placeholder="Description"
        />

        {/* PRIORITY */}
        <select
          className="border p-2 w-full"
          value={priority}
          onChange={(e) =>
            setPriority(
              e.target.value as
                | "LOW"
                | "MEDIUM"
                | "HIGH"
            )
          }
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        {/* DUE DATE */}
        <input
          type="date"
          className="border p-2 w-full"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
        />

        {/* ------------------------- */}
        {/* SUBTASKS SECTION */}
        {/* ------------------------- */}
        <div className="space-y-2 border-t pt-2">

          <div className="font-semibold text-sm">
            Subtasks
          </div>

          {/* EXISTING SUBTASKS */}
          {subtasks.map((sub, index) => (
            <label
              key={sub.id || index}
              className="flex items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                checked={sub.completed}
                onChange={() =>
                  setSubtasks((prev) =>
                    prev.map((s, i) =>
                      i === index
                        ? {
                            ...s,
                            completed: !s.completed,
                          }
                        : s
                    )
                  )
                }
              />

              <input
                className="border p-1 flex-1 text-sm"
                value={sub.title}
                onChange={(e) =>
                  setSubtasks((prev) =>
                    prev.map((s, i) =>
                      i === index
                        ? {
                            ...s,
                            title: e.target.value,
                          }
                        : s
                    )
                  )
                }
              />
            </label>
          ))}

          {/* ADD NEW SUBTASK */}
          <div className="flex gap-2">
            <input
              className="border p-2 flex-1 text-sm"
              placeholder="New subtask..."
              value={newSubtask}
              onChange={(e) =>
                setNewSubtask(e.target.value)
              }
            />

            <button
              onClick={handleAddSubtask}
              className="px-2 py-1 text-sm bg-gray-200 rounded"
            >
              Add
            </button>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="text-sm px-3 py-1 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="text-sm px-3 py-1 bg-black text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}