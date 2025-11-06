"use client";
import React, { useState } from "react";
import ResultCard from "@/src/components/ResultCard";
import type { ApiResponse, SearchResult } from "@/src/lib/types";
import { search } from "@/src/lib/api";

export default function Page() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SearchResult[] | null>(null);
  const [summary, setSummary] = useState<string | undefined>();
  const [sources, setSources] = useState<string[] | undefined>();

  const displayError = (errorMessage: string, removeMs = 3000) => {
    setError(errorMessage);

    // Removing error message after defined seconds
    setTimeout(() => {
      setError(null);
    }, removeMs);
  };

  const sleep = (ms = 1500) =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve({});
      }, ms);
    });

  const run = async () => {
    setError(null);
    setResults(null);
    setSummary(undefined);
    setSources(undefined);

    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      displayError("Please enter a valid query.");
      return;
    }
    try {
      setLoading(true);
      // Replicating loading state
      await sleep();

      const data: ApiResponse = await search(trimmedQuery);
      setResults(data.results ?? []);
      setSummary(data.summary);
      setSources(data.sources);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      displayError(e?.message || "Something went wrong");
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      run();
    }
  };

  return (
    <main className="bg-linear-to-r bg from-pink-50 via-white to-pink-100 text-gray-900 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm">
            Mini <span className="text-grey-600">Search</span>
          </h1>
          <p className="mt-2 text-gray-700">Mini Search UI</p>
        </div>

        <div className="rounded-2xl bg-white/90 p-3 shadow-xl ring-1 ring-pink-100">
          <div className="flex gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Try Trust Badge"
              className="flex-1 rounded-xl border border-pink-200 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-grey-500"
            />
            <button
              onClick={run}
              className="rounded-xl bg-pink-600 px-5 py-3 font-semibold text-white shadow hover:bg-grey-700 active:scale-95 transition"
              disabled={loading}
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>

          {/* States */}
          {error && (
            <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-red-800">
              {error}
            </div>
          )}

          {results && (
            <div className="mt-4 space-y-3">
              {results.length === 0 ? (
                <div className="rounded-xl border border-pink-200 bg-pink-50 p-4 text-pink-800">
                  No results. Try different keywords.
                </div>
              ) : (
                <>
                  {summary && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
                      <div className="text-sm font-semibold mb-1">Summary</div>
                      <p className="text-sm leading-relaxed">{summary}</p>
                      {sources?.length ? (
                        <p className="mt-2 text-xs text-emerald-900/80">
                          Sources: {sources.join(", ")}
                        </p>
                      ) : null}
                    </div>
                  )}

                  {results.map((r, i) => (
                    <ResultCard key={r.id} r={r} index={i} />
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        <footer className="mt-6 text-center text-xs text-gray-600">
          Start your search journey with Aadit Soni ! :)
        </footer>
      </div>
    </main>
  );
}
