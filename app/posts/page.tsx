"use client";

import { useEffect, useState } from "react";
import { fetchPosts, fetchCompanies } from "@/lib/api";
import { Post, Company } from "@/lib/types";
import { Spinner } from "@/components/ui/Spinner";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [p, c] = await Promise.all([fetchPosts(), fetchCompanies()]);
      setPosts(p);
      setCompanies(c);
      setLoading(false);
    }
    load();
  }, []);


  const getCompanyName = (id: string) =>
    companies.find((c) => c.id === id)?.name || "Unknown";

  return (
    <div>
      <h2 className="text-lg sm:text-2xl font-bold mb-4">Posts</h2>
      <ul className="space-y-3">
        {loading ? (
         <Spinner size={4} />
        ) : (
          posts.map((p) => (
            <li key={p.id} className="p-4 bg-white rounded shadow">
              <h3 className="text-xs sm:text-base font-semibold">{p.title}</h3>
              <p className="text-xs sm:text-sm text-gray-500">
                {getCompanyName(p.resourceUid)} – {p.dateTime}
              </p>
              <p className="text-xs sm:text-base" >{p.content}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
