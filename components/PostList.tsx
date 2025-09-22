"use client";

import { useState } from "react";
import { Post } from "@/lib/types";
import { createOrUpdatePost } from "@/lib/api";
import Button from "./ui/Button";

type Props = {
  posts: Post[];
  onUpdate: (post: Post) => void;   // <-- parent must provide this
};

export default function PostList({ posts, onUpdate }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [localTitle, setLocalTitle] = useState("");
  const [localContent, setLocalContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEdit = (id: string) => {
    const chosen = posts.find((p) => p.id === id);
    if (!chosen) return;
    setEditingId(id);
    setLocalTitle(chosen.title);
    setLocalContent(chosen.content);
    setError(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setLocalTitle("");
    setLocalContent("");
    setError(null);
  };

  const handleSave = async (id: string) => {
    const chosen = posts.find((p) => p.id === id);
    if (!chosen) return;
    setSaving(true);
    setError(null);

    try {
      const updated = await createOrUpdatePost({
        id,
        title: localTitle,
        content: localContent,
        resourceUid: chosen.resourceUid,
        // keep same granularity you want; "YYYY-MM" is fine too
        dateTime: new Date().toISOString().slice(0, 7),
      });

      // tell the parent to update its posts state
      onUpdate(updated);

      // leave edit mode
      setEditingId(null);
      setLocalTitle("");
      setLocalContent("");
    } catch (err: any) {
      setError(err?.message || "Failed to save post");
    } finally {
      setSaving(false);
    }
  };

  if (!posts.length) return <p>No posts yet.</p>;

  return (
    <ul className="space-y-3 mb-4">
      {posts.map((p) => (
        <li key={p.id} className="p-2 sm:p-3 bg-white rounded flex justify-between items-start gap-4">
          <div className="flex-1">
            {editingId === p.id ? (
              <>
                <input
                  value={localTitle}
                  onChange={(e) => setLocalTitle(e.target.value)}
                  className="text-xs sm:text-base border rounded w-full p-1 mb-2"
                />
                <textarea
                  value={localContent}
                  onChange={(e) => setLocalContent(e.target.value)}
                  className="text-xs sm:text-base border rounded w-full p-1"
                />
                {error && <p className="text-xs sm:text-sm text-red-600 mt-2">{error}</p>}
              </>
            ) : (
              <>
                <p className="text-xs sm:text-base font-semibold">{p.title}</p>
                <p className="text-xs sm:text-sm text-gray-600">{p.content}</p>
              </>
            )}
          </div>

          <div className="flex flex-col items-end space-y-2">
            {editingId === p.id ? (
              <div className="flex flex-col gap-2">
                <Button onClick={() => handleSave(p.id)} disabled={saving}>
                  {saving ? "Saving..." : "Save"}
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button variant="outline" onClick={() => handleEdit(p.id)}>
                Edit
              </Button>
            )}
            <p className="text-xs text-gray-500">{p.dateTime}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
