"use client";

import Link from "next/link";
import Image from "next/image";
import Layout from "@/components/layout/Layout";

// Mock data for projects
const projects = [
  {
    id: 1,
    title: "Project One",
    description: "A brief description of project one and its key features.",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    title: "Project Two",
    description: "A brief description of project two and its key features.",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    title: "Project Three",
    description: "A brief description of project three and its key features.",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    title: "Project Four",
    description: "A brief description of project four and its key features.",
    image: "/placeholder.svg"
  }
];

// Mock data for talks
const talks = [
  {
    id: 1,
    title: "Modern Web Development",
    description: "An in-depth look at the latest trends and best practices in modern web development, including React, Next.js, and serverless architectures.",
    image: "/placeholder.svg",
    link: "#"
  },
  {
    id: 2,
    title: "UI/UX Principles",
    description: "Exploring the fundamental principles of user interface and experience design that every developer should know to create intuitive applications.",
    image: "/placeholder.svg",
    link: "#"
  }
];

export default function About() {
  return (
    <Layout currentPath="/about">
      {/* About Me Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden md:flex">
            <div className="md:flex-shrink-0 md:w-1/3">
              <div className="h-full w-full flex items-center justify-center bg-gray-100 p-8">
                <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <Image
                    src="/placeholder.svg"
                    alt="Profile picture"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="p-8 md:w-2/3">
              <h1 className="text-4xl font-bold text-gray-900 mb-6">About Me</h1>
              <p className="text-lg text-gray-600 mb-8">
                Hello! I'm a passionate developer with expertise in modern web technologies.
                I love creating beautiful, responsive, and user-friendly applications that solve real-world problems.
                With several years of experience in the field, I'm always eager to learn new technologies and share my knowledge with the community.
              </p>
              <Link 
                href="#contact" 
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">My Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gray-100 flex items-center justify-center">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={300}
                    height={200}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Talks Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Talks & Presentations</h2>
          <div className="space-y-8 max-w-4xl mx-auto">
            {talks.map((talk) => (
              <div key={talk.id} className="bg-white rounded-xl shadow-md overflow-hidden md:flex">
                <div className="md:flex-shrink-0 md:w-1/3">
                  <div className="h-full flex items-center justify-center bg-gray-100 p-4">
                    <Image
                      src={talk.image}
                      alt={talk.title}
                      width={300}
                      height={200}
                      className="object-cover w-full h-48 md:h-full"
                    />
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-semibold mb-3">{talk.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{talk.description}</p>
                  <Link 
                    href={talk.link} 
                    className="text-blue-600 hover:underline font-medium inline-flex items-center"
                  >
                    Watch Talk
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
