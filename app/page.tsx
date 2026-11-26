import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts();

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/posts/${post.slug}`}
            className="flex h-full flex-col rounded-xl border border-black/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5"
          >
            <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
              {post.category}
            </span>
            <h2 className="mt-2 text-lg font-semibold">{post.title}</h2>
            <p className="mt-2 flex-1 text-sm opacity-70">{post.summary}</p>
            <time className="mt-4 text-xs opacity-50">{post.date}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
