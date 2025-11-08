const Features = () => {
  const features = [
    {
      icon: '🎯',
      title: 'Industry-Relevant Curriculum',
      description: 'Learn skills that are in-demand in the current job market',
    },
    {
      icon: '👨‍🏫',
      title: 'Expert Mentors',
      description: 'Get guidance from professionals working at top tech companies',
    },
    {
      icon: '💻',
      title: 'Hands-On Projects',
      description: 'Build real-world projects to strengthen your portfolio',
    },
    {
      icon: '📱',
      title: 'Lifetime Access',
      description: 'Access course materials anytime, anywhere, forever',
    },
    {
      icon: '🤝',
      title: 'Doubt Support',
      description: 'Get your doubts cleared by mentors and teaching assistants',
    },
    {
      icon: '🏆',
      title: 'Certification',
      description: 'Receive industry-recognized certificates upon completion',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Coding Ninjas?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide the best learning experience to help you achieve your career goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

