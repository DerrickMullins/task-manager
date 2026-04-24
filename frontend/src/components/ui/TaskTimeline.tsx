import { useMemo } from "react";

type Task = {
  id: string;
  title: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority?: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string | null;
};

type Props = {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
};

// ----------------------
// STATUS COLOR
// ----------------------
function getStatusColor(status: string) {
  switch (status) {
    case "DONE":
      return "bg-green-500";
    case "IN_PROGRESS":
      return "bg-yellow-500";
    case "TODO":
    default:
      return "bg-gray-400";
  }
}

// ----------------------
// PRIORITY COLORS
// ----------------------
function getPriorityColor(priority?: string) {
  switch (priority) {
    case "HIGH":
      return "text-red-600 bg-red-100";
    case "MEDIUM":
      return "text-yellow-700 bg-yellow-100";
    case "LOW":
      return "text-green-700 bg-green-100";
    default:
      return "text-gray-500 bg-gray-100";
  }
}

// ----------------------
// OVERDUE CHECK
// ----------------------
function isOverdue(dueDate?: string | null) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}

export function TaskTimeline({ tasks, onSelectTask }: Props) {
  const sortedTasks = useMemo(() => {
    return [...tasks]
      .filter((t) => t.dueDate)
      .sort(
        (a, b) =>
          new Date(a.dueDate!).getTime() -
          new Date(b.dueDate!).getTime()
      );
  }, [tasks]);

  return (
    <div className="bg-white border rounded p-4 space-y-4">
      <h2 className="font-semibold text-lg">
        Timeline View
      </h2>

      <div className="space-y-2">
        {sortedTasks.map((task) => {
          const overdue = isOverdue(task.dueDate);

          return (
            <div
              key={task.id}
              onClick={() => onSelectTask(task)}
              className={`flex items-center justify-between p-3 rounded cursor-pointer border-l-4 transition
                ${
                  overdue
                    ? "border-red-500 bg-red-50"
                    : "border-gray-200 hover:bg-gray-50"
                }
              `}
            >
              {/* LEFT SIDE */}
              <div className="flex flex-col gap-1">
                <span className="font-medium">
                  {task.title}
                </span>

                <span className="text-xs text-gray-500">
                  Due:{" "}
                  {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : "—"}
                </span>

                {/* PRIORITY BADGE */}
                <span
                  className={`text-xs px-2 py-0.5 rounded w-fit ${getPriorityColor(
                    task.priority
                  )}`}
                >
                  {task.priority ?? "LOW"}
                </span>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex items-center gap-2">
                {/* STATUS DOT */}
                <span
                  className={`w-3 h-3 rounded-full ${getStatusColor(
                    task.status
                  )}`}
                />

                {/* OVERDUE LABEL */}
                {overdue && (
                  <span className="text-xs text-red-600 font-semibold">
                    Overdue
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}