"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Home() {
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  const addPoints = useCallback((points: number) => {
    setHistory((prev) => [...prev, score]);
    setScore((prev) => prev + points);
  }, [score]);

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const previousScore = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setScore(previousScore);
  }, [history]);

  const reset = useCallback(() => {
    setHistory([]);
    setScore(0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case "1":
          addPoints(1);
          break;
        case "2":
          addPoints(2);
          break;
        case "-":
          addPoints(-1);
          break;
        case "r":
        case "R":
          reset();
          break;
        case "z":
        case "Z":
          undo();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [addPoints, undo, reset]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Title */}
        <h1 className="text-center text-3xl font-bold tracking-tight text-white">
          NEANDERTHAL POETRY
        </h1>

        {/* Score Display */}
        <Card className="border-zinc-800 bg-zinc-900">
          <CardContent className="flex flex-col items-center py-12">
            <span
              className={cn(
                "text-8xl font-bold tabular-nums transition-colors",
                score > 0 && "text-green-500",
                score < 0 && "text-red-500",
                score === 0 && "text-white"
              )}
            >
              {score}
            </span>
            <span className="mt-2 text-lg text-zinc-400">points</span>
          </CardContent>
        </Card>

        {/* Score Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={() => addPoints(1)}
            className="flex-1 h-16 text-lg bg-green-600 hover:bg-green-700"
          >
            <div className="flex flex-col items-center">
              <span>+1 Easy</span>
              <kbd className="mt-1 text-xs opacity-70 font-mono">1</kbd>
            </div>
          </Button>
          <Button
            onClick={() => addPoints(2)}
            className="flex-1 h-16 text-lg bg-blue-600 hover:bg-blue-700"
          >
            <div className="flex flex-col items-center">
              <span>+2 Hard</span>
              <kbd className="mt-1 text-xs opacity-70 font-mono">2</kbd>
            </div>
          </Button>
          <Button
            onClick={() => addPoints(-1)}
            variant="destructive"
            className="flex-1 h-16 text-lg"
          >
            <div className="flex flex-col items-center">
              <span>-1 Penalty</span>
              <kbd className="mt-1 text-xs opacity-70 font-mono">-</kbd>
            </div>
          </Button>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={reset}
            variant="outline"
            className="flex-1 h-12 border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white"
          >
            <span>Reset</span>
            <kbd className="ml-2 text-xs opacity-70 font-mono">R</kbd>
          </Button>
          <Button
            onClick={undo}
            variant="outline"
            disabled={history.length === 0}
            className="flex-1 h-12 border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white disabled:opacity-40"
          >
            <span>Undo</span>
            <kbd className="ml-2 text-xs opacity-70 font-mono">Z</kbd>
          </Button>
        </div>
      </div>
    </div>
  );
}
