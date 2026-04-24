import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { TaskTimeline } from "./TaskTimeline";

describe("TaskTimeline", () => {
  it("sorts tasks by due date", () => {
    render(
      <TaskTimeline
        tasks={[
          {
            id: "1",
            title: "Later Task",
            status: "TODO",
            dueDate: "2026-12-01",
          },
          {
            id: "2",
            title: "Earlier Task",
            status: "TODO",
            dueDate: "2026-01-01",
          },
        ]}
        onSelectTask={vi.fn()}
      />
    );

    const items = screen.getAllByText(/task/i);

    // first should be earlier task
    expect(items[0].textContent).toContain("Earlier Task");
  });

  it("shows overdue label", () => {
    render(
      <TaskTimeline
        tasks={[
          {
            id: "1",
            title: "Old Task",
            status: "TODO",
            dueDate: "2000-01-01",
          },
        ]}
        onSelectTask={vi.fn()}
      />
    );

    expect(screen.getByText("Overdue")).toBeInTheDocument();
  });

  it("calls onSelectTask when clicked", async () => {
    const user = userEvent.setup();
    const mock = vi.fn();

    render(
      <TaskTimeline
        tasks={[
          {
            id: "1",
            title: "Clickable Task",
            status: "TODO",
            dueDate: "2026-01-01",
          },
        ]}
        onSelectTask={mock}
      />
    );

    await user.click(screen.getByText("Clickable Task"));

    expect(mock).toHaveBeenCalledTimes(1);
  });
});