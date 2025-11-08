import { useState } from 'react'

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Web Development', 'Data Structures', 'Machine Learning', 'Android', 'Competitive Programming']

  const allCourses = [
    {
      id: 1,
      title: 'Data Structures & Algorithms',
      category: 'Data Structures',
      description: 'Master the fundamentals of DSA and crack coding interviews',
      duration: '6 months',
      students: '15K+',
      rating: 4.8,
      price: '₹12,999',
      image: '📊',
    },
    {
      id: 2,
      title: 'Full Stack Web Development',
      category: 'Web Development',
      description: 'Build modern web applications using React, Node.js, and MongoDB',
      duration: '8 months',
      students: '12K+',
      rating: 4.9,
      price: '₹15,999',
      image: '🌐',
    },
    {
      id: 3,
      title: 'Machine Learning',
      category: 'Machine Learning',
      description: 'Learn ML algorithms and build AI-powered applications',
      duration: '6 months',
      students: '8K+',
      rating: 4.7,
      price: '₹14,999',
      image: '🤖',
    },
    {
      id: 4,
      title: 'Android Development',
      category: 'Android',
      description: 'Create Android apps using Kotlin and modern Android tools',
      duration: '5 months',
      students: '10K+',
      rating: 4.8,
      price: '₹13,999',
      image: '📱',
    },
    {
      id: 5,
      title: 'Competitive Programming',
      category: 'Competitive Programming',
      description: 'Excel in coding competitions and improve problem-solving skills',
      duration: '4 months',
      students: '20K+',
      rating: 4.9,
      price: '₹9,999',
      image: '⚡',
    },
    {
      id: 6,
      title: 'System Design',
      category: 'Web Development',
      description: 'Design scalable systems and prepare for senior engineering roles',
      duration: '3 months',
      students: '5K+',
      rating: 4.8,
      price: '₹11,999',
      image: '🏗️',
    },
    {
      id: 7,
      title: 'React.js Complete Course',
      category: 'Web Development',
      description: 'Master React.js from basics to advanced concepts',
      duration: '4 months',
      students: '18K+',
      rating: 4.9,
      price: '₹10,999',
      image: '⚛️',
    },
    {
      id: 8,
      title: 'Python for Data Science',
      category: 'Machine Learning',
      description: 'Learn Python and data science libraries for data analysis',
      duration: '5 months',
      students: '14K+',
      rating: 4.7,
      price: '₹12,499',
      image: '🐍',
    },
  ]

  const filteredCourses = selectedCategory === 'All'
    ? allCourses
    : allCourses.filter(course => course.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-ninja-blue to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Courses</h1>
          <p className="text-xl text-gray-200">Choose the perfect course for your career</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex flex-wrap gap-4">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="bg-gradient-to-br from-ninja-blue to-blue-600 p-8 text-center">
                <div className="text-6xl mb-4">{course.image}</div>
                <h3 className="text-xl font-bold text-white">{course.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>⏱️ {course.duration}</span>
                  <span>👥 {course.students}</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">⭐</span>
                    <span className="font-semibold">{course.rating}</span>
                  </div>
                  <span className="text-2xl font-bold text-ninja-orange">{course.price}</span>
                </div>
                <button className="w-full bg-ninja-orange text-white py-3 rounded-lg hover:bg-orange-600 transition font-semibold">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Courses

