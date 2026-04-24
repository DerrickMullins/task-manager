import { useState } from "react";
import { createTask } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
  employeeId: string;
};

export function CreateTaskModal({
  open,
  onClose,
  onCreated,
  employeeId,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const [priority, setPriority] =
    useState<"LOW" | "MEDIUM" | "HIGH">("LOW");

  const [status, setStatus] =
    useState<"TODO" | "IN_PROGRESS" | "DONE">(
      "TODO"
    );

  const [dueDate, setDueDate] = useState("");

  const [subtasks, setSubtasks] = useState<
    string[]
  >([]);

  if (!open) return null;

  console.log("employeeId PROP:", employeeId);

  async function handleSubmit() {
    try {
      const payload = {
        title,
        description,
        priority,
        status,
        employeeId,
        startDate: new Date().toISOString(),
        dueDate: dueDate || null,
        subtasks: subtasks.map((s) => ({
          title: s,
        })),
      };

      console.log("CREATE TASK PAYLOAD:", payload);

      await createTask(payload);

      onCreated();
      onClose();

      // reset form
      setTitle("");
      setDescription("");
      setPriority("LOW");
      setStatus("TODO");
      setDueDate("");
      setSubtasks([]);
    } catch (err) {
      console.error("CREATE TASK FAILED:", err);
    }
  }

  function addSubtask() {
    setSubtasks([...subtasks, ""]);
  }

  function updateSubtask(
    index: number,
    value: string
  ) {
    const copy = [...subtasks];
    copy[index] = value;
    setSubtasks(copy);
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-4 rounded w-[420px] space-y-3">

        <h2 className="text-lg font-bold">
          Create Task
        </h2>

        {/* TITLE */}
        <input
          className="w-full border p-2 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        {/* DESCRIPTION */}
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        {/* PRIORITY */}
        <select
          className="w-full border p-2 rounded"
          value={priority}
          onChange={(e) =>
            setPriority(
              e.target.value as any
            )
          }
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">
            MEDIUM
          </option>
          <option value="HIGH">HIGH</option>
        </select>

        {/* STATUS */}
        <select
          className="w-full border p-2 rounded"
          value={status}
          onChange={(e) =>
            setStatus(
              e.target.value as any
            )
          }
        >
          <option value="TODO">TODO</option>
          <option value="IN_PROGRESS">
            IN_PROGRESS
          </option>
          <option value="DONE">DONE</option>
        </select>

        {/* DUE DATE (fixes your 500 error) */}
        <input
          type="date"
          className="w-full border p-2 rounded"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
        />

        {/* SUBTASKS */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h3 className="font-medium">
              Subtasks
            </h3>

            <button
              onClick={addSubtask}
              className="text-sm text-blue-500"
            >
              + Add
            </button>
          </div>

          {subtasks.map((s, i) => (
            <input
              key={i}
              className="w-full border p-2 rounded"
              placeholder={`Subtask ${
                i + 1
              }`}
              value={s}
              onChange={(e) =>
                updateSubtask(
                  i,
                  e.target.value
                )
              }
            />
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose}>
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-black text-white px-3 py-1 rounded"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}