const Stats = () => {
  const stats = [
    { number: '50K+', label: 'Students Enrolled' },
    { number: '200+', label: 'Expert Mentors' },
    { number: '100+', label: 'Courses Available' },
    { number: '95%', label: 'Placement Rate' },
  ]

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-ninja-orange mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats

