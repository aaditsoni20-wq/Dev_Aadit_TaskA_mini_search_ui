import React from "react";
import type { SearchResult } from "../lib/types";

export default function ResultCard({
  r,
  index,
}: {
  r: SearchResult;
  index: number;
}) {
  return (
    <div className="rounded-2xl bg-white/90 shadow-lg ring-1 ring-pink-100 p-4 hover:shadow-pink-200 transition-shadow">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full text-pink-500 text-sm font-semibold shadow">
          {index + 1}
        </span>
        <h3 className="text-lg font-semibold text-gray-900">{r.title}</h3>
      </div>
      <p className="mt-2 text-gray-700 leading-relaxed">{r.snippet}</p>
    </div>
  );
}
