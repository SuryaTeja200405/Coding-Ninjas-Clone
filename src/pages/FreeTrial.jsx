import { useState } from 'react'

const FreeTrial = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    courseInterest: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const courses = [
    'Data Structures & Algorithms',
    'Full Stack Web Development',
    'Machine Learning',
    'Android Development',
    'Competitive Programming',
    'System Design',
    'React.js',
    'Python for Data Science',
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    setTimeout(() => {
      console.log('Free Trial Request:', formData)
      setIsSubmitting(false)
      setSubmitted(true)
    }, 1000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-ninja-blue to-blue-700 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h2>
          <p className="text-xl text-gray-600 mb-8">
            Your free trial request has been submitted successfully. Our team will contact you within 24 hours.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <p className="text-gray-700">
              <strong>What's Next?</strong>
            </p>
            <ul className="text-left mt-4 space-y-2 text-gray-600">
              <li>✓ You'll receive an email with trial access details</li>
              <li>✓ Our counselor will call you to understand your goals</li>
              <li>✓ Get 7 days of free access to selected course content</li>
              <li>✓ Attend a free live session with our mentors</li>
            </ul>
          </div>
          <a
            href="/"
            className="inline-block bg-ninja-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Back to Home
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-ninja-blue to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Start Your Free Trial</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Get 7 days of free access to premium courses. No credit card required!
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get Started Today</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ninja-orange focus:border-transparent outline-none transition"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ninja-orange focus:border-transparent outline-none transition"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ninja-orange focus:border-transparent outline-none transition"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="courseInterest" className="block text-sm font-medium text-gray-700 mb-2">
                  Course of Interest *
                </label>
                <select
                  id="courseInterest"
                  name="courseInterest"
                  value={formData.courseInterest}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ninja-orange focus:border-transparent outline-none transition"
                >
                  <option value="">Select a course</option>
                  {courses.map((course, index) => (
                    <option key={index} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-ninja-orange text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  'Start Free Trial'
                )}
              </button>
            </form>
          </div>

          <div>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What You Get</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">7 Days Free Access</h4>
                    <p className="text-gray-600 text-sm">Full access to course content for 7 days</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Live Sessions</h4>
                    <p className="text-gray-600 text-sm">Attend free live coding sessions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Guidance</h4>
                    <p className="text-gray-600 text-sm">Get personalized mentorship</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">No Credit Card</h4>
                    <p className="text-gray-600 text-sm">100% free, no payment required</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Certificate Preview</h4>
                    <p className="text-gray-600 text-sm">See what your certificate will look like</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-ninja-orange to-orange-600 rounded-xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="mr-3">🎓</span>
                  <span>50K+ Students Enrolled</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">⭐</span>
                  <span>4.8/5 Average Rating</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">💼</span>
                  <span>95% Placement Rate</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">👨‍🏫</span>
                  <span>200+ Expert Mentors</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What Students Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👨‍💼</div>
                <div>
                  <h4 className="font-semibold text-gray-900">Rahul Sharma</h4>
                  <p className="text-sm text-gray-600">Software Engineer</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"The free trial helped me understand the course structure. Best decision I made!"</p>
              <div className="flex text-yellow-400 mt-4">
                {'⭐'.repeat(5)}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👩‍💼</div>
                <div>
                  <h4 className="font-semibold text-gray-900">Priya Patel</h4>
                  <p className="text-sm text-gray-600">Web Developer</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"Free trial gave me confidence to enroll. The content quality is amazing!"</p>
              <div className="flex text-yellow-400 mt-4">
                {'⭐'.repeat(5)}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">👨‍💻</div>
                <div>
                  <h4 className="font-semibold text-gray-900">Amit Kumar</h4>
                  <p className="text-sm text-gray-600">ML Engineer</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"Started with free trial, now I'm working at my dream company. Thank you!"</p>
              <div className="flex text-yellow-400 mt-4">
                {'⭐'.repeat(5)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FreeTrial

