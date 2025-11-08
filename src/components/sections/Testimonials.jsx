const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rahul Sharma',
      role: 'Software Engineer at Google',
      image: '👨‍💼',
      text: 'Coding Ninjas helped me land my dream job at Google. The DSA course was comprehensive and the mentors were always available to help.',
    },
    {
      name: 'Priya Patel',
      role: 'Full Stack Developer at Amazon',
      image: '👩‍💼',
      text: 'The web development course gave me all the skills I needed. The projects were challenging and helped me build a strong portfolio.',
    },
    {
      name: 'Amit Kumar',
      role: 'ML Engineer at Microsoft',
      image: '👨‍💻',
      text: 'Excellent course structure and amazing mentors. The Machine Learning course prepared me well for my current role.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from our successful students who transformed their careers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"{testimonial.text}"</p>
              <div className="flex text-yellow-400 mt-4">
                {'⭐'.repeat(5)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

