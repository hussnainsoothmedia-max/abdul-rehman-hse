// Reading time: uses the post's own value if set, otherwise ~200 words a minute.
export function readTime(post: { body?: string; data: { readTime?: string } }) {
  if (post.data.readTime) return post.data.readTime;
  const words = (post.body || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min`;
}
