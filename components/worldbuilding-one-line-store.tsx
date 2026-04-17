"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const STORAGE_KEY = "worldbuilding-one-liners";

type Line = { id: string; text: string; createdAt: number };

function loadLines(): Line[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Line =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Line).id === "string" &&
        typeof (item as Line).text === "string" &&
        typeof (item as Line).createdAt === "number",
    );
  } catch {
    return [];
  }
}

export function WorldbuildingOneLineStore() {
  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(loadLines());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  function addLine() {
    const text = draft.trim();
    if (!text) return;
    setLines((prev) => [
      { id: crypto.randomUUID(), text, createdAt: Date.now() },
      ...prev,
    ]);
    setDraft("");
  }

  function removeLine(id: string) {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>세계관 한 줄 저장소</CardTitle>
          <CardDescription>
            떠오른 설정이나 분위기를 한 줄로 남겨 두세요. 이 기기의 브라우저에만
            저장됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            placeholder="예: 이 마을에선 밤이 되면 시계가 거꾸로 간다."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addLine();
            }}
            aria-label="세계관 한 줄 입력"
          />
          <Button
            type="button"
            onClick={addLine}
            className="w-full shrink-0 sm:w-auto"
          >
            저장
          </Button>
        </CardContent>
      </Card>

      {lines.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            아직 저장된 한 줄이 없습니다.
          </CardContent>
        </Card>
      ) : (
        <ul className="flex flex-col gap-3">
          {lines.map((line) => (
            <li key={line.id}>
              <Card>
                <CardContent className="flex items-start gap-3 pt-6">
                  <p className="flex-1 text-sm leading-relaxed">{line.text}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="shrink-0"
                    onClick={() => removeLine(line.id)}
                  >
                    삭제
                  </Button>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
