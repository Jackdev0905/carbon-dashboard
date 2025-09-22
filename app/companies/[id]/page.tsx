"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchCompanies, fetchPosts } from "@/lib/api";
import { Company, Post } from "@/lib/types";
import Chart from "@/components/Chart";
import PostList from "@/components/PostList";
import PostForm from "@/components/PostForm";
import { Spinner } from "@/components/ui/Spinner";

export default function CompanyDetailPage() {
  const [company, setCompany] = useState<Company | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const id = params.id;
  useEffect(() => {
    async function load() {
      const companies = await fetchCompanies();
      const posts = await fetchPosts();
      const selected = companies.find((c) => c.id === id) || null;
      setCompany(selected);
      setPosts(posts.filter((p) => p.resourceUid === id));
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) return <Spinner size={4} />;
  if (!company) return <p>Company not found</p>;

  return (
    <div>
      <h2 className="text-lg sm:text-2xl font-bold mb-4">{company.name}</h2>
      <div className="w-full p-2 sm:p-4 lg:w-1/2 mb-6 bg-white rounded shadow">
        <Chart data={company.emissions}  />
      </div>

      <h3 className="text-sm sm:text-xl font-semibold mb-2">Posts</h3>
      <PostList
        posts={posts}
        onUpdate={(updated) =>
          setPosts((prev) =>
            prev.map((p) => (p.id === updated.id ? updated : p))
          )
        }
      />
      <PostForm companyId={company.id} onAdd={(p) => setPosts([...posts, p])} />
    </div>
  );
}
