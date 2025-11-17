import ClientFilter from "./components/ClientFilter";
import { Post } from "@/types";

export default async function DashboardPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  return (
    <section className="mt-6 p-4 w-96 bg-linear-to-br from-bg-stone-700 to-lime-950 border-4 rounded-4xl border-stone-800 shadow-lime-900 shadow-xl/30">
      <h2 className="text-xl font-semibold text-center">Server-Fetched Posts</h2>
      <ClientFilter posts={posts} />
    </section>
  );
}