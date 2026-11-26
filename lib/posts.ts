import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  content: string;
};

const POSTS_DIR = path.join(process.cwd(), "content/posts");

export function getPosts(): Post[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(POSTS_DIR, file), "utf8"),
      );
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        date: new Date(data.date).toISOString().slice(0, 10), // YAML이 날짜를 Date로 파싱함
        category: data.category,
        summary: data.summary,
        content,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}
