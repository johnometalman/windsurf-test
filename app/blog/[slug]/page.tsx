"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { getPostBySlug, getRelatedPosts } from "@/lib/api/posts";
import { Post, PostPreview } from "@/types/blog";

interface BlogPostProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function BlogPost({ params }: BlogPostProps) {
  const resolvedParams = React.use(params);
  const [currentPost, setCurrentPost] = useState<Post | undefined>(undefined);
  const [relatedPosts, setRelatedPosts] = useState<PostPreview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [post, related] = await Promise.all([
          getPostBySlug(resolvedParams.slug),
          getRelatedPosts(resolvedParams.slug, 4)
        ]);
        setCurrentPost(post);
        setRelatedPosts(related);
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }
  
  if (!currentPost) {
    return <div>Post no encontrado</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-gray-800">MiBlog</Link>
          <nav>
            <ul className="flex space-x-6">
              <li><Link href="/" className="text-gray-700 hover:text-blue-600">Inicio</Link></li>
              <li><Link href="/about" className="text-gray-700 hover:text-blue-600">Sobre mí</Link></li>
              <li><Link href="/blog" className="text-gray-700 hover:text-blue-600 font-medium">Blog</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Image */}
        <div className="w-full h-96 bg-gray-200 flex items-center justify-center">
          <span className="text-gray-400 text-lg">Imagen del artículo</span>
        </div>

        {/* Blog Content */}
        <article className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="mb-8">
            <span className="text-blue-600 font-medium">{currentPost.category}</span>
            <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">{currentPost.title}</h1>
            <div className="flex items-center text-gray-500">
              <span>{currentPost.date}</span>
              <span className="mx-2">•</span>
              <span>5 min de lectura</span>
            </div>
          </div>

          <div 
            className="prose prose-lg max-w-none prose-headings:mb-4 prose-p:mb-6 prose-h2:mt-8 prose-h3:mt-6 prose-h2:text-2xl prose-h3:text-xl prose-p:text-gray-700 prose-headings:text-gray-900 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: currentPost.content }}
          />
        </article>

        {/* Related Posts */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">Artículos Relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">Miniatura</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="text-blue-600 hover:underline inline-flex items-center"
                    >
                      Leer más
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} MiBlog. Todos los derechos reservados.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Twitter/X</a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:underline">TikTok</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
