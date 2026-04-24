const API_URL = "http://localhost:3000";

export async function getEmployees() {
  const res = await fetch(`${API_URL}/employees`);
  return res.json();
}

export async function getTasks(employeeId?: string) {
  const url = employeeId
    ? `http://localhost:3000/tasks?employeeId=${employeeId}`
    : `http://localhost:3000/tasks`;

  const res = await fetch(url);
  return res.json();
}

export async function createTask(data: any) {
  const res = await fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
}

export async function updateTask(id: string, data: any) {
  const res = await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function deleteSubtask(taskId: string, subtaskId: string) {
  const res = await fetch(
    `http://localhost:3000/tasks/${taskId}/subtasks/${subtaskId}`,
    {
      method: "DELETE",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to delete subtask");
  }

  return res.json();
}

export async function updateTaskStatus(
  taskId: string,
  status: string
) {
  await fetch(
    `http://localhost:3000/tasks/${taskId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );
}

export async function toggleSubtask(
  taskId: string,
  subtaskId: string,
  completed: boolean
) {
  const res = await fetch(
    `http://localhost:3000/tasks/${taskId}/subtasks/${subtaskId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed }),
    }
  );

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
}

export async function deleteTask(id: string) {
  const res = await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete task");
  }

  return res.json();
}

export async function createEmployee(data: {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  department: string;
}) {
  const res = await fetch("http://localhost:3000/employees", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to create employee");
  }

  return res.json();
}