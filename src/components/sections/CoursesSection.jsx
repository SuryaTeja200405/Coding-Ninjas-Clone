import { Link } from 'react-router-dom'

const CoursesSection = () => {
  const courses = [
    {
      id: 1,
      title: 'Data Structures & Algorithms',
      description: 'Master the fundamentals of DSA and crack coding interviews',
      duration: '6 months',
      students: '15K+',
      rating: 4.8,
      image: '📊',
    },
    {
      id: 2,
      title: 'Full Stack Web Development',
      description: 'Build modern web applications using React, Node.js, and MongoDB',
      duration: '8 months',
      students: '12K+',
      rating: 4.9,
      image: '🌐',
    },
    {
      id: 3,
      title: 'Machine Learning',
      description: 'Learn ML algorithms and build AI-powered applications',
      duration: '6 months',
      students: '8K+',
      rating: 4.7,
      image: '🤖',
    },
    {
      id: 4,
      title: 'Android Development',
      description: 'Create Android apps using Kotlin and modern Android tools',
      duration: '5 months',
      students: '10K+',
      rating: 4.8,
      image: '📱',
    },
    {
      id: 5,
      title: 'Competitive Programming',
      description: 'Excel in coding competitions and improve problem-solving skills',
      duration: '4 months',
      students: '20K+',
      rating: 4.9,
      image: '⚡',
    },
    {
      id: 6,
      title: 'System Design',
      description: 'Design scalable systems and prepare for senior engineering roles',
      duration: '3 months',
      students: '5K+',
      rating: 4.8,
      image: '🏗️',
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Popular Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our wide range of courses designed by industry experts
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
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
                  <span>👥 {course.students} students</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">⭐</span>
                    <span className="font-semibold">{course.rating}</span>
                  </div>
                  <span className="text-ninja-orange font-bold">View Details</span>
                </div>
                <Link
                  to="/courses"
                  className="block w-full bg-ninja-orange text-white text-center py-3 rounded-lg hover:bg-orange-600 transition"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/courses"
            className="inline-block bg-ninja-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            View All Courses
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CoursesSection

