"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";
import type { ClickCounts } from "@/lib/clicks";

async function requestCounts(init?: RequestInit): Promise<ClickCounts> {
  try {
    const response = await fetch("/api/clicks", init);
    return response.ok ? await response.json() : {};
  } catch {
    // 집계에 실패해도 링크 이동은 막지 않고, 숫자만 그대로 둡니다.
    return {};
  }
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<ClickCounts>({});

  // 응답 순서가 뒤바뀌어도 숫자가 줄어들지 않도록 더 큰 값을 남깁니다.
  function mergeCounts(next: ClickCounts) {
    setCounts((prev) => {
      const merged = { ...prev };
      for (const [id, count] of Object.entries(next)) {
        merged[id] = Math.max(merged[id] ?? 0, count);
      }
      return merged;
    });
  }

  useEffect(() => {
    requestCounts().then(mergeCounts);
  }, []);

  async function handleClick(id: string) {
    mergeCounts(
      await requestCounts({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
        keepalive: true,
      }),
    );
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
