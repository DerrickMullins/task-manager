import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { TaskCard } from "./TaskCard";
import * as api from "@/lib/api";

// Mock API calls
vi.mock("@/lib/api", () => ({
  toggleSubtask: vi.fn(),
  deleteTask: vi.fn(),
}));

describe("TaskCard - subtasks", () => {
  it("renders subtasks correctly", () => {
    render(
      <TaskCard
        task={{
          id: "1",
          title: "Test Task",
          status: "TODO",
          subtasks: [
            {
              id: "s1",
              title: "My Subtask",
              completed: false,
            },
          ],
        }}
        onDragStart={vi.fn()}
      />
    );

    expect(screen.getByText("My Subtask")).toBeInTheDocument();
  });

  it("toggles subtask checkbox and calls API", async () => {
    const user = userEvent.setup();
    const mockToggle = api.toggleSubtask as unknown as ReturnType<typeof vi.fn>;

    render(
      <TaskCard
        task={{
          id: "1",
          title: "Test Task",
          status: "TODO",
          subtasks: [
            {
              id: "s1",
              title: "My Subtask",
              completed: false,
            },
          ],
        }}
        onDragStart={vi.fn()}
      />
    );

    const checkbox = screen.getByRole("checkbox");

    await user.click(checkbox);

    expect(mockToggle).toHaveBeenCalledWith(
      "1",
      "s1",
      true
    );
  });

  it("can uncheck a completed subtask", async () => {
    const user = userEvent.setup();
    const mockToggle = api.toggleSubtask as unknown as ReturnType<typeof vi.fn>;

    render(
      <TaskCard
        task={{
          id: "1",
          title: "Test Task",
          status: "TODO",
          subtasks: [
            {
              id: "s1",
              title: "My Subtask",
              completed: true,
            },
          ],
        }}
        onDragStart={vi.fn()}
      />
    );

    const checkbox = screen.getByRole("checkbox");

    await user.click(checkbox);

    expect(mockToggle).toHaveBeenCalledWith(
      "1",
      "s1",
      false
    );
  });
});