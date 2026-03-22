import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationDisplay } from "../ToolInvocationDisplay";

afterEach(() => {
  cleanup();
});

test("shows 'Created' with filename for str_replace_editor create command", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "str_replace_editor",
        state: "result",
        args: { command: "create", path: "/components/Card.jsx" },
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Created Card.jsx")).toBeDefined();
});

test("shows 'Edited' with filename for str_replace_editor str_replace command", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "str_replace_editor",
        state: "result",
        args: { command: "str_replace", path: "/App.jsx" },
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Edited App.jsx")).toBeDefined();
});

test("shows 'Viewing' with filename for str_replace_editor view command", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "str_replace_editor",
        state: "result",
        args: { command: "view", path: "/components/Button.jsx" },
        result: "file contents",
      }}
    />
  );

  expect(screen.getByText("Viewing Button.jsx")).toBeDefined();
});

test("shows 'Inserted into' with filename for insert command", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "str_replace_editor",
        state: "result",
        args: { command: "insert", path: "/utils/helpers.js" },
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Inserted into helpers.js")).toBeDefined();
});

test("shows 'Deleted' with filename for file_manager delete command", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "file_manager",
        state: "result",
        args: { command: "delete", path: "/old-file.jsx" },
        result: { success: true },
      }}
    />
  );

  expect(screen.getByText("Deleted old-file.jsx")).toBeDefined();
});

test("shows 'Renamed' with both filenames for file_manager rename command", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "file_manager",
        state: "result",
        args: { command: "rename", path: "/old.jsx", new_path: "/new.jsx" },
        result: { success: true },
      }}
    />
  );

  expect(screen.getByText("Renamed old.jsx → new.jsx")).toBeDefined();
});

test("shows in-progress label while tool is running", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "str_replace_editor",
        state: "call",
        args: { command: "create", path: "/components/Modal.jsx" },
      }}
    />
  );

  expect(screen.getByText("Creating Modal.jsx")).toBeDefined();
});

test("shows in-progress label for editing", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "str_replace_editor",
        state: "call",
        args: { command: "str_replace", path: "/App.jsx" },
      }}
    />
  );

  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("shows in-progress label for deleting", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "file_manager",
        state: "call",
        args: { command: "delete", path: "/temp.jsx" },
      }}
    />
  );

  expect(screen.getByText("Deleting temp.jsx")).toBeDefined();
});

test("falls back to toolName for unknown tools", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "some_other_tool",
        state: "result",
        args: {},
        result: "done",
      }}
    />
  );

  expect(screen.getByText("some_other_tool")).toBeDefined();
});

test("shows 'Modified' with filename when command is unknown", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolName: "str_replace_editor",
        state: "result",
        args: { command: "unknown_command", path: "/file.jsx" },
        result: "Success",
      }}
    />
  );

  expect(screen.getByText("Modified file.jsx")).toBeDefined();
});
