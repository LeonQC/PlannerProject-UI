import { useState, useRef, useEffect } from "react";
import type { Issue } from "../../types/types";

interface IssueHeaderProps {
  issue: Issue;
  onSaveTitle: (newTitle: string) => void;
}

export function IssueHeader({ issue, onSaveTitle }: IssueHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(issue.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    if (title.trim() && title !== issue.title) onSaveTitle(title.trim());
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={(e) => e.key === "Enter" && handleBlur()}
        className="w-full text-xl font-medium text-[#deebff] bg-[#1d2125] border-2 border-[#0747a6] rounded px-2 py-1 outline-none"
      />
    );
  }

  return (
    <h2
      onClick={() => setIsEditing(true)}
      className="text-xl font-medium text-[#deebff] cursor-pointer hover:bg-[#1d2125] p-1 -m-1 rounded transition-colors break-words border border-transparent hover:border-[#2c3136]"
    >
      {issue.title}
    </h2>
  );
}
