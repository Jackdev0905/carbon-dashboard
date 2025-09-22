import { fetchCompanies, fetchPosts } from "@/lib/api";
import { Company, Post } from "@/lib/types";
import { create } from "zustand";

type State = {
  companies: Company[];
  posts: Post[];
  fetchData: () => Promise<void>;
};

export const useStore = create<State>((set) => ({
  companies: [],
  posts: [],
  fetchData: async () => {
    const companies = await fetchCompanies();
    const posts = await fetchPosts();
    set({ companies, posts });
  },
}));
