import { getPosts } from '@/lib/data/posts'
import { Post } from '@/types/blog'

describe('getPosts', () => {
  test('should return an array of posts', () => {
    const posts = getPosts()
    
    expect(Array.isArray(posts)).toBe(true)
    expect(posts.length).toBeGreaterThan(0)
  })

  test('should return posts with correct structure', () => {
    const posts = getPosts()
    const firstPost = posts[0]

    expect(firstPost).toHaveProperty('id')
    expect(firstPost).toHaveProperty('title')
    expect(firstPost).toHaveProperty('excerpt')
    expect(firstPost).toHaveProperty('slug')
    expect(firstPost).toHaveProperty('image')
    expect(firstPost).toHaveProperty('date')
    expect(firstPost).toHaveProperty('category')
    expect(firstPost).toHaveProperty('content')
  })

  test('should return posts with correct types', () => {
    const posts = getPosts()
    const firstPost = posts[0]

    expect(typeof firstPost.id).toBe('number')
    expect(typeof firstPost.title).toBe('string')
    expect(typeof firstPost.excerpt).toBe('string')
    expect(typeof firstPost.slug).toBe('string')
    expect(typeof firstPost.image).toBe('string')
    expect(typeof firstPost.date).toBe('string')
    expect(typeof firstPost.category).toBe('string')
    expect(typeof firstPost.content).toBe('string')
  })

  test('should return posts with valid content', () => {
    const posts = getPosts()
    const firstPost = posts[0]

    expect(firstPost.title.length).toBeGreaterThan(0)
    expect(firstPost.excerpt.length).toBeGreaterThan(0)
    expect(firstPost.slug.length).toBeGreaterThan(0)
    expect(firstPost.content.length).toBeGreaterThan(0)
    expect(firstPost.category.length).toBeGreaterThan(0)
  })

  test('should return consistent number of posts', () => {
    const posts1 = getPosts()
    const posts2 = getPosts()

    expect(posts1.length).toBe(posts2.length)
    expect(posts1).toEqual(posts2)
  })

  test('should return posts with unique IDs', () => {
    const posts = getPosts()
    const ids = posts.map(post => post.id)
    const uniqueIds = [...new Set(ids)]

    expect(ids.length).toBe(uniqueIds.length)
  })

  test('should return posts with unique slugs', () => {
    const posts = getPosts()
    const slugs = posts.map(post => post.slug)
    const uniqueSlugs = [...new Set(slugs)]

    expect(slugs.length).toBe(uniqueSlugs.length)
  })
})
