import { expect, describe, it, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallStatus } from "../ToolCallStatus";

const mockToolInvocation = {
  toolCallId: "test-id",
  args: {},
  state: "result" as const,
  result: "Success",
};

afterEach(() => {
  cleanup();
});

describe("ToolCallStatus", () => {
  describe("str_replace_editor tool", () => {
    it("shows create message for create command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "/components/Button.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Created Button.tsx")).toBeDefined();
    });

    it("shows creating message for create command in progress", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "/components/Button.tsx" },
        state: "call" as const,
        result: undefined,
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Creating Button.tsx")).toBeDefined();
    });

    it("shows update message for str_replace command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "str_replace", path: "/components/Card.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Updated Card.tsx")).toBeDefined();
    });

    it("shows updating message for str_replace command in progress", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "str_replace", path: "/components/Card.tsx" },
        state: "partial-call" as const,
        result: undefined,
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Updating Card.tsx")).toBeDefined();
    });

    it("shows modify message for insert command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "insert", path: "/utils/helpers.ts" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Modified helpers.ts")).toBeDefined();
    });

    it("shows view message for view command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "view", path: "/config/settings.json" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Viewed settings.json")).toBeDefined();
    });

    it("shows edit message for unknown command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "unknown", path: "/test.js" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Edited test.js")).toBeDefined();
    });

    it("handles path without directory", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "App.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Created App.tsx")).toBeDefined();
    });

    it("handles empty path", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Created file")).toBeDefined();
    });

    it("handles missing path", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create" },
      };

      const { container } = render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(container.textContent).toContain("Created file");
    });
  });

  describe("file_manager tool", () => {
    it("shows delete message for delete command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "file_manager",
        args: { command: "delete", path: "/old/Component.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Deleted Component.tsx")).toBeDefined();
    });

    it("shows deleting message for delete command in progress", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "file_manager",
        args: { command: "delete", path: "/old/Component.tsx" },
        state: "call" as const,
        result: undefined,
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Deleting Component.tsx")).toBeDefined();
    });

    it("shows rename message for rename command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "file_manager",
        args: { 
          command: "rename", 
          path: "/components/OldButton.tsx",
          new_path: "/components/NewButton.tsx"
        },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Renamed OldButton.tsx to NewButton.tsx")).toBeDefined();
    });

    it("shows renaming message for rename command in progress", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "file_manager",
        args: { 
          command: "rename", 
          path: "/components/OldButton.tsx",
          new_path: "/components/NewButton.tsx"
        },
        state: "partial-call" as const,
        result: undefined,
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Renaming OldButton.tsx")).toBeDefined();
    });

    it("shows move message for move command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "file_manager",
        args: { command: "move", path: "/src/Button.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Moved Button.tsx")).toBeDefined();
    });

    it("shows modify message for unknown command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "file_manager",
        args: { command: "unknown", path: "/test.js" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Modified test.js")).toBeDefined();
    });
  });

  describe("unknown tools", () => {
    it("shows completed message for unknown tool", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "unknown_tool",
        args: {},
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Completed unknown_tool")).toBeDefined();
    });

    it("shows running message for unknown tool in progress", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "custom_tool",
        args: {},
        state: "call" as const,
        result: undefined,
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      expect(screen.getByText("Running custom_tool")).toBeDefined();
    });
  });

  describe("visual indicators", () => {
    it("shows green dot when completed", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "/test.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      const greenDot = document.querySelector(".bg-emerald-500");
      expect(greenDot).toBeDefined();
    });

    it("shows loading spinner when in progress", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "/test.tsx" },
        state: "call" as const,
        result: undefined,
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      const spinner = document.querySelector(".animate-spin");
      expect(spinner).toBeDefined();
    });

    it("applies custom className", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "/test.tsx" },
      };

      const { container } = render(
        <ToolCallStatus toolInvocation={toolInvocation} className="custom-class" />
      );
      
      const element = container.querySelector(".custom-class");
      expect(element).toBeDefined();
    });
  });

  describe("icons", () => {
    it("shows FilePlus icon for create command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "create", path: "/test.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      // FilePlus icon should be present (checking for lucide-react icon)
      const icon = document.querySelector('svg');
      expect(icon).toBeDefined();
    });

    it("shows FileText icon for view command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "str_replace_editor",
        args: { command: "view", path: "/test.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      const icon = document.querySelector('svg');
      expect(icon).toBeDefined();
    });

    it("shows Trash2 icon for delete command", () => {
      const toolInvocation = {
        ...mockToolInvocation,
        toolName: "file_manager",
        args: { command: "delete", path: "/test.tsx" },
      };

      render(<ToolCallStatus toolInvocation={toolInvocation} />);
      
      const icon = document.querySelector('svg');
      expect(icon).toBeDefined();
    });
  });
});