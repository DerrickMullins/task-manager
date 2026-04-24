import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { CreateTaskModal } from "./CreateTaskModal";
import * as api from "@/lib/api";

vi.mock("@/lib/api", () => ({
  createTask: vi.fn(),
}));

describe("CreateTaskModal", () => {
  it("renders when open", () => {
    render(
      <CreateTaskModal
        open={true}
        onClose={vi.fn()}
        onCreated={vi.fn()}
        employeeId="emp1"
      />
    );

    expect(screen.getByText("Create Task")).toBeInTheDocument();
  });

  it("fills and submits form", async () => {
    const user = userEvent.setup();
    const mockCreate = api.createTask as unknown as ReturnType<typeof vi.fn>;

    render(
      <CreateTaskModal
        open={true}
        onClose={vi.fn()}
        onCreated={vi.fn()}
        employeeId="emp1"
      />
    );

    await user.type(screen.getByPlaceholderText("Title"), "New Task");

    await user.click(
      screen.getByRole("button", { name: "Create" })
    );

    expect(mockCreate).toHaveBeenCalled();
  });

  it("calls onCreated after submit", async () => {
    const user = userEvent.setup();
    const mockOnCreated = vi.fn();

    render(
      <CreateTaskModal
        open={true}
        onClose={vi.fn()}
        onCreated={mockOnCreated}
        employeeId="emp1"
      />
    );

    await user.type(screen.getByPlaceholderText("Title"), "Task");

    await user.click(
      screen.getByRole("button", { name: "Create" })
    );

    expect(mockOnCreated).toHaveBeenCalled();
  });
});