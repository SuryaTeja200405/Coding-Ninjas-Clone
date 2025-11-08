const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-ninja-blue to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Coding Ninjas</h1>
          <p className="text-xl text-gray-200">Empowering students to achieve their career dreams</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            At Coding Ninjas, we believe that everyone deserves access to quality programming education. 
            Our mission is to make coding education accessible, affordable, and effective for students 
            from all backgrounds.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We provide industry-relevant courses taught by experienced mentors who are passionate about 
            teaching. Our comprehensive curriculum, hands-on projects, and career support help students 
            transform their careers and achieve their goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h3>
            <p className="text-gray-700 leading-relaxed">
              Coding Ninjas was founded with a vision to bridge the gap between academic learning and 
              industry requirements. We started as a small team of passionate educators and have grown 
              into a community of thousands of successful students.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-ninja-orange mr-2">✓</span>
                <span>Student-first approach</span>
              </li>
              <li className="flex items-start">
                <span className="text-ninja-orange mr-2">✓</span>
                <span>Quality education</span>
              </li>
              <li className="flex items-start">
                <span className="text-ninja-orange mr-2">✓</span>
                <span>Industry relevance</span>
              </li>
              <li className="flex items-start">
                <span className="text-ninja-orange mr-2">✓</span>
                <span>Continuous improvement</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🎓</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Expert Mentors</h4>
              <p className="text-gray-600">
                Learn from industry professionals with years of experience
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📈</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Proven Results</h4>
              <p className="text-gray-600">
                95% placement rate with top tech companies
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💡</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Innovative Learning</h4>
              <p className="text-gray-600">
                Interactive courses with hands-on projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

