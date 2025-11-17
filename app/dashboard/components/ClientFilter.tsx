"use client";

import { useState } from "react";
import { Post } from "@/types";

export default function ClientFilter({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState("");

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="mt-6">
      <input
        className="w-64 p-2 border-2 ml-10 border-stone-600 bg-lime-950 text-gray-200 rounded"
        placeholder="Filter posts..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <ul className="mt-4 space-y-2 text-center">
        {filtered.slice(0, 8).map((p) => (
          <li key={p.id} className="text-gray-200">
            <strong>{p.title}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}