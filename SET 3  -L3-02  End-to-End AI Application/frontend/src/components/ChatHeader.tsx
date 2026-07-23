import { Bot, Sparkles } from "lucide-react";

export default function ChatHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-zinc-200 bg-white/80 px-6 py-4 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none">
          <Bot className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5">
            AI Assistant <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            Powered by LangChain + Ollama
          </p>
        </div>
      </div>
    </header>
  );
}