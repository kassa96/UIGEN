"use client";

import { Loader2, FilePlus, FileEdit, Eye, FileInput, Trash2, ArrowRightLeft, Wrench } from "lucide-react";

interface ToolInvocation {
  toolName: string;
  state: string;
  args?: Record<string, unknown>;
  result?: unknown;
}

interface ToolInvocationDisplayProps {
  toolInvocation: ToolInvocation;
}

function getFileName(path: unknown): string {
  if (typeof path !== "string") return "";
  const segments = path.split("/");
  return segments[segments.length - 1] || path;
}

function getToolDisplay(toolInvocation: ToolInvocation): { icon: React.ReactNode; label: string } {
  const { toolName, args } = toolInvocation;
  const path = args?.path;
  const fileName = getFileName(path);
  const iconClass = "w-3.5 h-3.5";

  if (toolName === "str_replace_editor") {
    const command = args?.command as string | undefined;

    switch (command) {
      case "create":
        return { icon: <FilePlus className={iconClass} />, label: `Created ${fileName}` };
      case "str_replace":
        return { icon: <FileEdit className={iconClass} />, label: `Edited ${fileName}` };
      case "insert":
        return { icon: <FileInput className={iconClass} />, label: `Inserted into ${fileName}` };
      case "view":
        return { icon: <Eye className={iconClass} />, label: `Viewing ${fileName}` };
      default:
        return { icon: <FileEdit className={iconClass} />, label: `Modified ${fileName}` };
    }
  }

  if (toolName === "file_manager") {
    const command = args?.command as string | undefined;

    if (command === "delete") {
      return { icon: <Trash2 className={iconClass} />, label: `Deleted ${fileName}` };
    }
    if (command === "rename") {
      const newFileName = getFileName(args?.new_path);
      return { icon: <ArrowRightLeft className={iconClass} />, label: `Renamed ${fileName} → ${newFileName}` };
    }
  }

  return { icon: <Wrench className={iconClass} />, label: toolName };
}

export function ToolInvocationDisplay({ toolInvocation }: ToolInvocationDisplayProps) {
  const isComplete = toolInvocation.state === "result" && toolInvocation.result != null;
  const { icon, label } = getToolDisplay(toolInvocation);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200">
      {isComplete ? (
        <>
          <span className="text-emerald-600">{icon}</span>
          <span className="text-neutral-700">{label}</span>
        </>
      ) : (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
          <span className="text-neutral-700">{label.replace(/^(Created|Edited|Inserted into|Deleted|Renamed|Viewing)/, (m) => {
            const map: Record<string, string> = {
              "Created": "Creating",
              "Edited": "Editing",
              "Inserted into": "Inserting into",
              "Deleted": "Deleting",
              "Renamed": "Renaming",
              "Viewing": "Viewing",
            };
            return map[m] || m;
          })}</span>
        </>
      )}
    </div>
  );
}
