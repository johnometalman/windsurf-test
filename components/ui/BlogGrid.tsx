import { PostPreview } from '@/types/blog';
import PostCard from './PostCard';

interface BlogGridProps {
  posts: PostPreview[];
  variant?: 'default' | 'featured' | 'compact';
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
    large?: number;
  };
}

export default function BlogGrid({ 
  posts, 
  variant = 'default',
  columns = { mobile: 1, tablet: 2, desktop: 3, large: 4 }
}: BlogGridProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  };

  const gapClasses = {
    default: 'gap-4 sm:gap-6 lg:gap-8',
    compact: 'gap-3 sm:gap-4'
  };

  const getGridClass = () => {
    const cols = columns.desktop || 3;
    const gridMap: Record<number, string> = {
      1: gridClasses[1],
      2: gridClasses[2], 
      3: gridClasses[3],
      4: gridClasses[4]
    };
    return gridMap[cols] || gridClasses[3];
  };

  const gapClass = variant === 'compact' ? gapClasses.compact : gapClasses.default;

  return (
    <div className={`${getGridClass()} ${gapClass}`}>
      {posts.map((post) => (
        <PostCard 
          key={post.id} 
          post={post} 
          variant={variant}
          showCategory={variant !== 'compact'}
          showDate={variant !== 'compact'}
        />
      ))}
    </div>
  );
}
