import Link from 'next/link';
import Image from 'next/image';
import { PostPreview } from '@/types/blog';

interface PostCardProps {
  post: PostPreview;
  variant?: 'default' | 'featured' | 'compact';
  showCategory?: boolean;
  showDate?: boolean;
}

export default function PostCard({ 
  post, 
  variant = 'default', 
  showCategory = true,
  showDate = true 
}: PostCardProps) {
  const baseClasses = "bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300";
  
  const imageClasses = {
    default: "h-48 sm:h-56",
    featured: "h-64 sm:h-80",
    compact: "h-24 w-24 sm:h-32 sm:w-32 flex-shrink-0"
  };

  const contentClasses = {
    default: "p-4 sm:p-6",
    featured: "p-6 sm:p-8",
    compact: "flex-grow p-4"
  };

  const titleClasses = {
    default: "text-lg sm:text-xl font-semibold mb-2",
    featured: "text-xl sm:text-2xl font-bold mb-4", 
    compact: "text-sm sm:text-base font-semibold mb-2"
  };

  const excerptClasses = {
    default: "text-gray-600 mb-4 line-clamp-3",
    featured: "text-gray-700 mb-6 line-clamp-4",
    compact: "text-sm text-gray-600 mb-2 line-clamp-2"
  };

  const linkClasses = {
    default: "text-blue-600 hover:underline inline-flex items-center",
    featured: "text-blue-600 hover:underline inline-flex items-center font-medium",
    compact: "text-sm text-blue-600 hover:underline inline-flex items-center"
  };

  const layoutClasses = variant === 'compact' 
    ? "flex gap-4" 
    : "flex flex-col h-full";

  return (
    <article className={`${baseClasses} ${layoutClasses}`}>
      {/* Image */}
      <div className={`${imageClasses[variant]} bg-gray-200 flex items-center justify-center relative overflow-hidden`}>
        {post.image && post.image !== "/placeholder.svg" ? (
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <span className="text-gray-400 text-sm sm:text-base text-center px-4">
            {variant === 'compact' ? 'Miniatura' : 'Imagen del artículo'}
          </span>
        )}
      </div>

      {/* Content */}
      <div className={contentClasses[variant]}>
        {/* Category */}
        {showCategory && variant !== 'compact' && (
          <span className="text-blue-600 font-medium text-sm mb-2 inline-block">
            {post.category}
          </span>
        )}

        {/* Title */}
        <h3 className={titleClasses[variant]}>
          <Link 
            href={`/blog/${post.slug}`}
            className="text-gray-900 hover:text-blue-600 transition-colors"
          >
            {post.title}
          </Link>
        </h3>

        {/* Date */}
        {showDate && variant !== 'compact' && (
          <div className="text-sm text-gray-500 mb-3">
            {post.date}
          </div>
        )}

        {/* Excerpt */}
        <p className={excerptClasses[variant]}>
          {post.excerpt}
        </p>

        {/* Read More Link */}
        <Link 
          href={`/blog/${post.slug}`}
          className={linkClasses[variant]}
        >
          {variant === 'compact' ? 'Leer →' : 'Leer más'}
          <svg 
            className="w-4 h-4 ml-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}
