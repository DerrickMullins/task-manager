import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TaskCard } from "./TaskCard";

describe("TaskCard", () => {
  it("renders task title", () => {
    render(
      <TaskCard
        task={{
          id: "1",
          title: "Test Task",
          status: "TODO"
        }}
        onDragStart={() => {}}
      />
    );

    expect(screen.getByText("Test Task")).toBeInTheDocument();
  });
});