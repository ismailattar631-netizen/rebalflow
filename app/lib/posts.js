import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function readingTime(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

function parseFile(file) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = data.slug || file.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date),
    updated: data.updated
      ? data.updated instanceof Date
        ? data.updated.toISOString().slice(0, 10)
        : String(data.updated)
      : null,
    author: data.author || "Ismail",
    tags: data.tags || [],
    image: data.image || null,
    imageAlt: data.imageAlt || data.title,
    draft: Boolean(data.draft),
    minutes: readingTime(content),
    content,
  };
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parseFile)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug) {
  return getAllPosts().find((p) => p.slug === slug) || null;
}

export function renderMarkdown(md) {
  const renderer = new marked.Renderer();
  renderer.link = ({ href, title, tokens }) => {
    const text = marked.Parser.parseInline(tokens);
    const external = /^https?:\/\//.test(href) && !href.includes("rebalflow.com");
    const t = title ? ` title="${title}"` : "";
    return external
      ? `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>`
      : `<a href="${href}"${t}>${text}</a>`;
  };
  renderer.image = ({ href, title, text }) => {
    const cap = title ? `<figcaption>${title}</figcaption>` : "";
    return `<figure><img src="${href}" alt="${text}" loading="lazy" />${cap}</figure>`;
  };
  return marked.parse(md, { renderer });
}

export function formatDate(d) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
