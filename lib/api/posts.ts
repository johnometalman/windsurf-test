import { Post, PostPreview } from '@/types/blog';

const API_BASE_URL = 'http://localhost:3001';

export async function getPosts(): Promise<Post[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/posts`);
    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.statusText}`);
    }
    return response.json();
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
}

export async function getFeaturedPost(): Promise<Post> {
  const posts = await getPosts();
  return posts[0];
}

export async function getRecentPosts(limit: number = 4): Promise<PostPreview[]> {
  const posts = await getPosts();
  return posts
    .slice(1, limit + 1)
    .map(({ id, title, excerpt, slug, image, date, category }) => ({
      id,
      title,
      excerpt,
      slug,
      image,
      date,
      category
    }));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  const normalizedSlug = decodeURIComponent(slug).toLowerCase();
  return posts.find(post => post.slug.toLowerCase() === normalizedSlug);
}

export async function getRelatedPosts(currentSlug: string, limit: number = 4): Promise<PostPreview[]> {
  const posts = await getPosts();
  return posts
    .filter(post => post.slug !== currentSlug)
    .slice(0, limit)
    .map(({ id, title, excerpt, slug, image, date, category }) => ({
      id,
      title,
      excerpt,
      slug,
      image,
      date,
      category
    }));
}
