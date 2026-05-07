import { useState } from "react";
import { Card } from "@/components/ui/card";

export function ThreadCard({ thread }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="overflow-hidden border-border bg-card">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full cursor-pointer items-center justify-between border-none bg-transparent px-5 py-4 text-left text-sm font-medium text-foreground"
      >
        <span>{thread.title}</span>
        <span
          className={`text-xs text-muted-foreground transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>
      {expanded && (
        <div className="flex flex-col gap-2.5 px-5 pb-4">
          {thread.tweets.map((tweet, i) => (
            <div
              key={i}
              className="whitespace-pre-wrap rounded-lg border border-border bg-muted p-3 text-xs leading-[18px] text-secondary-foreground"
            >
              {tweet}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
