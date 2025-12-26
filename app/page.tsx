"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import PostCard from "@/components/ui/PostCard";
import BlogGrid from "@/components/ui/BlogGrid";
import { getFeaturedPost, getRecentPosts } from "@/lib/api/posts";
import { PostPreview } from "@/types/blog";

export default function Home() {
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
      <Layout currentPath="/">
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-gray-600">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout currentPath="/">
      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="bg-gray-200 h-64 w-full rounded-lg flex items-center justify-center text-gray-400">
                [Profile Image]
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-4">About Me</h2>
              <p className="text-gray-600 mb-4">
                Hello! I'm a passionate developer who loves building web applications with modern technologies. 
                I specialize in React, Next.js, and TypeScript, and I'm always eager to learn and share my knowledge.
              </p>
              <p className="text-gray-600 mb-6">
                In this blog, I write about web development, programming tips, and share my journey as a developer.
              </p>
              <Link 
                href="/about" 
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Latest Articles</h2>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Featured Post */}
            <div className="lg:w-2/3">
              <PostCard post={featuredPost} variant="featured" />
            </div>
            
            {/* Recent Posts */}
            <div className="lg:w-1/3">
              <BlogGrid posts={recentPosts} variant="compact" columns={{ mobile: 1, tablet: 1, desktop: 1, large: 1 }} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
