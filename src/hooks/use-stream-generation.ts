"use client";

import { useState } from "react";

export function useStreamGeneration() {
  const [chunks, setChunks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function start(url: string, body: unknown) {
    setLoading(true);
    setChunks([]);

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!res.body) {
      setLoading(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const text = decoder.decode(value);
      setChunks((prev) => [...prev, text]);
    }

    setLoading(false);
  }

  return { chunks, loading, start };
}
