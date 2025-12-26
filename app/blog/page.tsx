"use client";

import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import PostCard from "@/components/ui/PostCard";
import BlogGrid from "@/components/ui/BlogGrid";
import { getFeaturedPost, getRecentPosts } from "@/lib/api/posts";

export default function Blog() {
  const [featuredPost, setFeaturedPost] = useState<any>(null);
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featured, recent] = await Promise.all([
          getFeaturedPost(),
          getRecentPosts(4)
        ]);
        setFeaturedPost(featured);
        setRecentPosts(recent);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Layout currentPath="/blog">
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-gray-600">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout currentPath="/blog">
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          {/* Featured Post */}
          <section className="mb-16">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Artículos Recientes</h1>
            <PostCard post={featuredPost} variant="featured" />
          </section>

          {/* Blog Grid */}
          <section>
            <h2 className="text-2xl font-bold mb-8 text-gray-800">Más Artículos</h2>
            <BlogGrid posts={recentPosts} columns={{ mobile: 1, tablet: 2, desktop: 2, large: 2 }} />
          </section>
        </div>
      </main>
    </Layout>
  );
}
