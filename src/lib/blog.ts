import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'src/content/blog');

export type ServiceLink = { label: string; href: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  category?: string;
  excerpt: string;
  image?: string;
  author?: string;
  reviewer?: string;
  serviceLinks?: ServiceLink[];
  content?: string;
};

export function getSortedPostsData(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));
  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    return {
      slug,
      ...(matterResult.data as Omit<BlogPost, 'slug' | 'content'>),
    };
  });
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostData(slug: string): BlogPost | null {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);
  return {
    slug,
    content: matterResult.content,
    ...(matterResult.data as Omit<BlogPost, 'slug' | 'content'>),
  };
}

/** Convert heading text into a URL-safe anchor id. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/** Extract level-2 headings from markdown to build an in-page table of contents. */
export function extractHeadings(markdown: string): { text: string; id: string }[] {
  const headings: { text: string; id: string }[] = [];
  let inCode = false;
  for (const rawLine of markdown.split('\n')) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = /^##\s+(.*)$/.exec(line);
    if (match) {
      const text = match[1].replace(/[*_`]/g, '').trim();
      headings.push({ text, id: slugifyHeading(text) });
    }
  }
  return headings;
}

/** Return up to `limit` other posts to show as related reading. */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const posts = getSortedPostsData();
  const current = posts.find((p) => p.slug === slug);
  const others = posts.filter((p) => p.slug !== slug);
  if (current?.category) {
    const sameCategory = others.filter((p) => p.category === current.category);
    const rest = others.filter((p) => p.category !== current.category);
    return [...sameCategory, ...rest].slice(0, limit);
  }
  return others.slice(0, limit);
}
