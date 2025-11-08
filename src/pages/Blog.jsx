import { useState } from 'react'

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Programming', 'Career', 'Tutorials', 'Interview Tips', 'Tech News']

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Data Structures Every Programmer Should Know',
      category: 'Programming',
      author: 'Rajesh Kumar',
      date: '2024-02-10',
      readTime: '8 min read',
      image: '📊',
      excerpt: 'Master these fundamental data structures to excel in coding interviews and real-world applications.',
      views: 12500,
      likes: 890,
    },
    {
      id: 2,
      title: 'How to Crack Coding Interviews at FAANG Companies',
      category: 'Interview Tips',
      author: 'Priya Sharma',
      date: '2024-02-08',
      readTime: '12 min read',
      image: '💼',
      excerpt: 'A comprehensive guide to preparing for technical interviews at top tech companies.',
      views: 18900,
      likes: 1200,
    },
    {
      id: 3,
      title: 'Building Your First React Application: A Step-by-Step Guide',
      category: 'Tutorials',
      author: 'Amit Patel',
      date: '2024-02-05',
      readTime: '15 min read',
      image: '⚛️',
      excerpt: 'Learn React from scratch by building a complete todo application with modern best practices.',
      views: 15200,
      likes: 950,
    },
    {
      id: 4,
      title: 'The Future of AI in Software Development',
      category: 'Tech News',
      author: 'Sneha Reddy',
      date: '2024-02-03',
      readTime: '10 min read',
      image: '🤖',
      excerpt: 'Exploring how artificial intelligence is transforming the software development landscape.',
      views: 9800,
      likes: 650,
    },
    {
      id: 5,
      title: 'From Student to Software Engineer: My Journey',
      category: 'Career',
      author: 'Vikram Singh',
      date: '2024-02-01',
      readTime: '6 min read',
      image: '🚀',
      excerpt: 'A personal story of transitioning from a computer science student to a professional developer.',
      views: 11200,
      likes: 780,
    },
    {
      id: 6,
      title: 'Mastering Dynamic Programming: Patterns and Strategies',
      category: 'Programming',
      author: 'Rajesh Kumar',
      date: '2024-01-28',
      readTime: '20 min read',
      image: '🧩',
      excerpt: 'Learn the most common DP patterns and how to identify when to use dynamic programming.',
      views: 14500,
      likes: 1100,
    },
    {
      id: 7,
      title: 'Remote Work: Tips for Staying Productive as a Developer',
      category: 'Career',
      author: 'Anjali Mehta',
      date: '2024-01-25',
      readTime: '7 min read',
      image: '🏠',
      excerpt: 'Best practices for maintaining productivity and work-life balance while working remotely.',
      views: 8700,
      likes: 520,
    },
    {
      id: 8,
      title: 'Understanding REST APIs: A Beginner\'s Guide',
      category: 'Tutorials',
      author: 'Amit Patel',
      date: '2024-01-22',
      readTime: '12 min read',
      image: '🌐',
      excerpt: 'Everything you need to know about REST APIs, from basics to advanced concepts.',
      views: 13200,
      likes: 890,
    },
    {
      id: 9,
      title: 'Top 5 Programming Languages to Learn in 2024',
      category: 'Tech News',
      author: 'Sneha Reddy',
      date: '2024-01-20',
      readTime: '9 min read',
      image: '💻',
      excerpt: 'Discover which programming languages are in high demand and worth learning this year.',
      views: 16700,
      likes: 1350,
    },
  ]

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-ninja-blue to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-gray-200">Insights, tutorials, and tips from our expert community</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredPosts.length > 0 && (
          <div className="mb-12 bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3 bg-gradient-to-br from-ninja-blue to-blue-600 p-12 flex items-center justify-center">
                <div className="text-8xl">{filteredPosts[0].image}</div>
              </div>
              <div className="md:w-2/3 p-8">
                <span className="inline-block px-3 py-1 bg-ninja-orange text-white text-xs font-semibold rounded-full mb-3">
                  Featured
                </span>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">{filteredPosts[0].title}</h2>
                <p className="text-gray-600 mb-4">{filteredPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span>✍️ {filteredPosts[0].author}</span>
                  <span>📅 {formatDate(filteredPosts[0].date)}</span>
                  <span>⏱️ {filteredPosts[0].readTime}</span>
                </div>
                <button className="bg-ninja-orange text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition font-semibold">
                  Read More
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Categories</h2>
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-ninja-orange text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="bg-gradient-to-br from-ninja-blue to-blue-600 p-8 text-center">
                <div className="text-5xl mb-2">{post.image}</div>
                <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full">
                  {post.category}
                </span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-3">
                    <span>👁️ {post.views.toLocaleString()}</span>
                    <span>❤️ {post.likes}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-4 pb-4 border-b">
                  <span>✍️ {post.author}</span>
                  <span>📅 {formatDate(post.date)}</span>
                </div>

                <button className="w-full bg-ninja-orange text-white py-2 rounded-lg hover:bg-orange-600 transition font-semibold">
                  Read Article
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No blog posts found in this category.</p>
          </div>
        )}

        <div className="mt-16 bg-gradient-to-r from-ninja-blue to-blue-700 rounded-xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Stay Updated</h2>
          <p className="text-blue-100 mb-6">Get the latest articles and tutorials delivered to your inbox</p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 outline-none"
            />
            <button className="bg-ninja-orange px-6 py-3 rounded-lg hover:bg-orange-600 transition font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog

