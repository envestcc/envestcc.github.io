import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export const SITE = {
  title: 'Chen Chen',
  description: 'Writing on Linux, systems programming, and infrastructure by Chen Chen.',
  url: 'https://envestcc.github.io',
  author: 'Chen Chen',
  github: 'https://github.com/envestcc',
  email: 'chen1233216@hotmail.com',
} as const;

const CATEGORY_SLUG_MAP: Record<string, string> = {
  '技术': 'tech',
  '随笔': 'essays',
  '笔记': 'notes',
  '数学': 'math',
};

export function categoryToSlug(category: string): string {
  const mapped = CATEGORY_SLUG_MAP[category];
  if (mapped) return mapped;
  const ascii = category
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  return ascii || encodeURIComponent(category.toLowerCase());
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    if (diff !== 0) return diff;
    return b.id.localeCompare(a.id);
  });
}

export interface CategoryInfo {
  name: string;
  slug: string;
  count: number;
}

export function getCategories(posts: PostEntry[]): CategoryInfo[] {
  const map = new Map<string, CategoryInfo>();
  for (const post of posts) {
    const name = post.data.category;
    const existing = map.get(name);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(name, { name, slug: categoryToSlug(name), count: 1 });
    }
  }
  return Array.from(map.values());
}

export function formatDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function estimateReadingTime(body: string | undefined): string {
  if (!body) return '1 min read';
  const stripped = body
    .replace(/```[\s\S]*?```/g, (block) => ' ' + block.slice(0, 600) + ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  const cjkCount = (stripped.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const latinWords = stripped
    .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(cjkCount / 320 + latinWords / 220));
  return `${minutes} min read`;
}
