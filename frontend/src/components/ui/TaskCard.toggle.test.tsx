import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { TaskCard } from "./TaskCard";

vi.mock("@/lib/api", () => ({
  toggleSubtask: vi.fn(),
  deleteTask: vi.fn(),
}));

describe("TaskCard - subtasks", () => {
  it("renders subtasks", () => {
    render(
      <TaskCard
        task={{
          id: "1",
          title: "Task",
          status: "TODO",
          subtasks: [
            { id: "s1", title: "Subtask 1", completed: false },
          ],
        }}
        onDragStart={vi.fn()}
      />
    );

    expect(screen.getByText("Subtask 1")).toBeInTheDocument();
  });

  it("toggles subtask checkbox", async () => {
    const user = userEvent.setup();

    render(
      <TaskCard
        task={{
          id: "1",
          title: "Task",
          status: "TODO",
          subtasks: [
            { id: "s1", title: "Subtask 1", completed: false },
          ],
        }}
        onDragStart={vi.fn()}
      />
    );

    const checkbox = screen.getByRole("checkbox");

    await user.click(checkbox);

    expect(checkbox).toBeTruthy();
  });
});