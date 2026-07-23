import { useEffect, useRef } from "react";
import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Message } from "../pages/ChatPage";

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

export default function ChatWindow({ messages, isLoading }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        {messages.map((message) => {
          const isUser = message.role === "user";
          return (
            <div
              key={message.id}
              className={cn(
                "flex items-start gap-4 animate-in fade-in slide-in-from-bottom-3 duration-200",
                isUser ? "flex-row-reverse" : "flex-row"
              )}
            >
              {/* Avatar */}
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 select-none items-center justify-center rounded-lg border text-sm font-medium shadow-sm",
                  isUser
                    ? "bg-zinc-900 border-zinc-800 text-white dark:bg-zinc-50 dark:border-zinc-200 dark:text-zinc-950"
                    : "bg-white border-zinc-200 text-zinc-950 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-50"
                )}
              >
                {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
              </div>

              {/* Message Bubble */}
              <div
                className={cn(
                  "flex flex-col gap-1 max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm",
                  isUser
                    ? "bg-indigo-600 text-white rounded-tr-none"
                    : "bg-white border border-zinc-200 text-zinc-900 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100 rounded-tl-none"
                )}
              >
                <div className="whitespace-pre-wrap leading-relaxed">{message.content}</div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-4">
            <div className="flex h-9 w-9 shrink-0 select-none items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-950 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-50 shadow-sm">
              <Bot className="h-5 w-5" />
            </div>
            <div className="flex flex-col gap-1 max-w-[80%] rounded-2xl rounded-tl-none border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-500 shadow-sm dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400">
              <div className="flex items-center gap-2 py-1">
                <span className="font-medium text-xs">AI is thinking...</span>
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 dark:bg-zinc-500 [animation-delay:-0.3s]"></span>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 dark:bg-zinc-500 [animation-delay:-0.15s]"></span>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 dark:bg-zinc-500"></span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}