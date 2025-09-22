"use client";

import { useState } from "react";
import { createOrUpdatePost } from "@/lib/api";
import { Post } from "@/lib/types";
import Button from "./ui/Button";

export default function PostForm({
  companyId,
  onAdd,
}: {
  companyId: string;
  onAdd: (post: Post) => void;
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const newPost = await createOrUpdatePost({
        title,
        content,
        resourceUid: companyId,
        dateTime: new Date().toISOString().slice(0, 10), // "YYYY-MM-DD"
      });
      onAdd(newPost);
      setTitle("");
      setContent("");
    } catch (err: any) {
      setError(err.message || "Failed to save post");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-2 sm:p-4 bg-white rounded shadow mt-4">
      <h4 className="text-xs sm:text-base font-semibold mb-2">Add Post</h4>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="text-xs sm:text-base border rounded w-full p-2 mb-2"
        required
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="text-xs sm:text-base border rounded w-full p-2 mb-2"
        required
      />
      {error && <p className="text-xs sm:text-base text-red-600 mb-2">{error}</p>}
     
      <Button
        type="submit"
        disabled={saving}
      >
        {saving ? "Saving..." : "Save Post"}
      </Button>
    </form>
  );
}
