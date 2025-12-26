import { render, screen } from '@testing-library/react'
import Home from '@/app/page'
import { getFeaturedPost, getRecentPosts } from '@/lib/data/posts'
import { Post } from '@/types/blog'

// Mock the child components to focus on testing the Home component logic
jest.mock('@/components/layout/Layout', () => {
  return function MockLayout({ children, currentPath }: { children: React.ReactNode; currentPath: string }) {
    return <div data-testid="layout" data-current-path={currentPath}>{children}</div>
  }
})

jest.mock('@/components/ui/PostCard', () => {
  return function MockPostCard({ post, variant }: { post: Post; variant: string }) {
    return <div data-testid="post-card" data-variant={variant} data-post-id={post.id}>{post.title}</div>
  }
})

jest.mock('@/components/ui/BlogGrid', () => {
  return function MockBlogGrid({ posts, variant, columns }: { 
    posts: any[]; 
    variant: string; 
    columns: any 
  }) {
    return (
      <div data-testid="blog-grid" data-variant={variant}>
        {posts.map(post => <div key={post.id} data-testid="blog-post">{post.title}</div>)}
      </div>
    )
  }
})

describe('Home Page', () => {
  test('should render the layout component with correct path', () => {
    render(<Home />)
    
    const layout = screen.getByTestId('layout')
    expect(layout).toBeInTheDocument()
    expect(layout).toHaveAttribute('data-current-path', '/')
  })

  test('should render the about section with correct content', () => {
    render(<Home />)
    
    // Check for about section heading
    expect(screen.getByText('About Me')).toBeInTheDocument()
    
    // Check for about section content
    expect(screen.getByText(/Hello! I'm a passionate developer/)).toBeInTheDocument()
    expect(screen.getByText(/I specialize in React, Next.js, and TypeScript/)).toBeInTheDocument()
    
    // Check for "Learn More" link
    const learnMoreLink = screen.getByRole('link', { name: 'Learn More' })
    expect(learnMoreLink).toBeInTheDocument()
    expect(learnMoreLink).toHaveAttribute('href', '/about')
  })

  test('should render the blog section with correct heading', () => {
    render(<Home />)
    
    expect(screen.getByText('Latest Articles')).toBeInTheDocument()
  })

  test('should render featured post component', () => {
    render(<Home />)
    
    const featuredPost = getFeaturedPost()
    const postCard = screen.getByTestId('post-card')
    
    expect(postCard).toBeInTheDocument()
    expect(postCard).toHaveAttribute('data-variant', 'featured')
    expect(postCard).toHaveAttribute('data-post-id', featuredPost.id.toString())
    expect(postCard).toHaveTextContent(featuredPost.title)
  })

  test('should render recent posts in blog grid', () => {
    render(<Home />)
    
    const recentPosts = getRecentPosts(4)
    const blogGrid = screen.getByTestId('blog-grid')
    
    expect(blogGrid).toBeInTheDocument()
    expect(blogGrid).toHaveAttribute('data-variant', 'compact')
    
    // Check that all recent posts are rendered
    const blogPostElements = screen.getAllByTestId('blog-post')
    expect(blogPostElements).toHaveLength(recentPosts.length)
    
    // Check that each recent post title is displayed
    recentPosts.forEach(post => {
      expect(screen.getByText(post.title)).toBeInTheDocument()
    })
  })

  test('should render profile image placeholder', () => {
    render(<Home />)
    
    expect(screen.getByText('[Profile Image]')).toBeInTheDocument()
  })

  test('should have correct section structure and styling', () => {
    render(<Home />)
    
    // Check that sections exist with correct classes
    const aboutSection = screen.getByText('About Me').closest('section')
    expect(aboutSection).toHaveClass('bg-gray-50')
    
    const blogSection = screen.getByText('Latest Articles').closest('section')
    expect(blogSection).toBeInTheDocument()
  })

  test('should use correct data functions', () => {
    // Test that the data functions return expected results
    const featuredPost = getFeaturedPost()
    const recentPosts = getRecentPosts(4)
    
    expect(featuredPost).toBeDefined()
    expect(featuredPost).toHaveProperty('id')
    expect(featuredPost).toHaveProperty('title')
    
    expect(Array.isArray(recentPosts)).toBe(true)
    expect(recentPosts.length).toBeGreaterThan(0)
    expect(recentPosts.length).toBeLessThanOrEqual(4)
  })

  test('should render consistent layout structure', () => {
    const { container } = render(<Home />)
    
    // Check for main layout structure
    expect(container.querySelector('section')).toBeInTheDocument()
    expect(container.querySelector('.container')).toBeInTheDocument()
    
    // Check for responsive grid layout
    const flexContainer = container.querySelector('.flex.flex-col.lg\\:flex-row')
    expect(flexContainer).toBeInTheDocument()
  })
})
