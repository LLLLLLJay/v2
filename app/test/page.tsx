import type { Metadata } from "next";

import { WorldbuildingOneLineStore } from "@/components/worldbuilding-one-line-store";

export const metadata: Metadata = {
  title: "세계관 한 줄 저장소",
  description: "한 줄씩 모아 두는 세계관 메모",
};

export default function TestPage() {
  return (
    <main className="min-h-dvh bg-muted/30 py-8">
      <WorldbuildingOneLineStore />
    </main>
  );
}
