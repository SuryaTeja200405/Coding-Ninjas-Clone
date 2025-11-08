import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-ninja-blue via-blue-700 to-ninja-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Learn Coding from the
              <span className="text-ninja-orange"> Best Mentors</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Master programming skills with industry experts. Build real-world projects and land your dream job.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/courses"
                className="bg-ninja-orange text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition text-center"
              >
                Explore Courses
              </Link>
              <Link
                to="/free-trial"
                className="bg-white text-ninja-blue px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition text-center"
              >
                Free Trial
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-ninja-orange rounded-full flex items-center justify-center">
                    <span className="text-2xl">👨‍💻</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Expert Mentors</h3>
                    <p className="text-sm text-gray-300">Learn from industry professionals</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-ninja-orange rounded-full flex items-center justify-center">
                    <span className="text-2xl">📚</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Comprehensive Curriculum</h3>
                    <p className="text-sm text-gray-300">Cover all topics from basics to advanced</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-ninja-orange rounded-full flex items-center justify-center">
                    <span className="text-2xl">💼</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Career Support</h3>
                    <p className="text-sm text-gray-300">Get placement assistance and guidance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

