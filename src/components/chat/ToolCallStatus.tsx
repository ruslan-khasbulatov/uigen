"use client";

import { Loader2, FileText, FileEdit, FilePlus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolInvocation {
  toolCallId: string;
  toolName: string;
  args: Record<string, any>;
  state: "partial-call" | "call" | "result";
  result?: any;
}

interface ToolCallStatusProps {
  toolInvocation: ToolInvocation;
  className?: string;
}

function getToolMessage(toolName: string, args: Record<string, any>, state: string): string {
  if (toolName === "str_replace_editor" && args) {
    const { command, path } = args;
    const fileName = path ? path.split('/').pop() || path : 'file';
    
    switch (command) {
      case "create":
        return state === "result" ? `Created ${fileName}` : `Creating ${fileName}`;
      case "str_replace":
        return state === "result" ? `Updated ${fileName}` : `Updating ${fileName}`;
      case "insert":
        return state === "result" ? `Modified ${fileName}` : `Modifying ${fileName}`;
      case "view":
        return state === "result" ? `Viewed ${fileName}` : `Viewing ${fileName}`;
      default:
        return state === "result" ? `Edited ${fileName}` : `Editing ${fileName}`;
    }
  }
  
  if (toolName === "file_manager" && args) {
    const { command, path, new_path } = args;
    const fileName = path ? path.split('/').pop() || path : 'file';
    const newFileName = new_path ? new_path.split('/').pop() || new_path : 'file';
    
    switch (command) {
      case "delete":
        return state === "result" ? `Deleted ${fileName}` : `Deleting ${fileName}`;
      case "rename":
        return state === "result" ? `Renamed ${fileName} to ${newFileName}` : `Renaming ${fileName}`;
      case "move":
        return state === "result" ? `Moved ${fileName}` : `Moving ${fileName}`;
      default:
        return state === "result" ? `Modified ${fileName}` : `Modifying ${fileName}`;
    }
  }
  
  // Fallback for other tools
  return state === "result" ? `Completed ${toolName}` : `Running ${toolName}`;
}

function getToolIcon(toolName: string, args: Record<string, any>) {
  if (toolName === "str_replace_editor" && args) {
    const { command } = args;
    switch (command) {
      case "create":
        return FilePlus;
      case "view":
        return FileText;
      default:
        return FileEdit;
    }
  }
  
  if (toolName === "file_manager" && args) {
    const { command } = args;
    switch (command) {
      case "delete":
        return Trash2;
      default:
        return FileEdit;
    }
  }
  
  return FileText;
}

export function ToolCallStatus({ toolInvocation, className }: ToolCallStatusProps) {
  const { toolName, args, state, result } = toolInvocation;
  const isCompleted = state === "result" && result;
  const message = getToolMessage(toolName, args, state);
  const IconComponent = getToolIcon(toolName, args);
  
  return (
    <div className={cn(
      "inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200",
      className
    )}>
      {isCompleted ? (
        <>
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <IconComponent className="w-3 h-3 text-neutral-600" />
          <span className="text-neutral-700 font-medium">{message}</span>
        </>
      ) : (
        <>
          <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
          <IconComponent className="w-3 h-3 text-neutral-600" />
          <span className="text-neutral-700 font-medium">{message}</span>
        </>
      )}
    </div>
  );
}