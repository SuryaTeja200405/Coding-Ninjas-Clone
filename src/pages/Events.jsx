import { useState } from 'react'

const Events = () => {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const filters = ['All', 'Upcoming', 'Past', 'Webinars', 'Workshops', 'Competitions']

  const events = [
    {
      id: 1,
      title: 'Data Structures Masterclass',
      type: 'Webinar',
      date: '2024-02-15',
      time: '6:00 PM IST',
      duration: '2 hours',
      status: 'Upcoming',
      attendees: 1200,
      image: '📊',
      description: 'Learn advanced data structures and algorithms from industry experts',
      speaker: 'Dr. Rajesh Kumar',
      tags: ['DSA', 'Algorithms', 'Interview Prep'],
    },
    {
      id: 2,
      title: 'React.js Workshop',
      type: 'Workshop',
      date: '2024-02-20',
      time: '10:00 AM IST',
      duration: '4 hours',
      status: 'Upcoming',
      attendees: 850,
      image: '⚛️',
      description: 'Hands-on workshop on building modern React applications',
      speaker: 'Priya Sharma',
      tags: ['React', 'Frontend', 'Web Development'],
    },
    {
      id: 3,
      title: 'Coding Competition - Ninja Challenge',
      type: 'Competition',
      date: '2024-02-25',
      time: '3:00 PM IST',
      duration: '3 hours',
      status: 'Upcoming',
      attendees: 2500,
      image: '🏆',
      description: 'Compete with coders nationwide and win exciting prizes',
      speaker: 'Competition Team',
      tags: ['Competitive Programming', 'Coding', 'Prizes'],
    },
    {
      id: 4,
      title: 'Machine Learning Fundamentals',
      type: 'Webinar',
      date: '2024-01-30',
      time: '7:00 PM IST',
      duration: '2 hours',
      status: 'Past',
      attendees: 2100,
      image: '🤖',
      description: 'Introduction to machine learning concepts and applications',
      speaker: 'Amit Patel',
      tags: ['ML', 'AI', 'Data Science'],
    },
    {
      id: 5,
      title: 'System Design Workshop',
      type: 'Workshop',
      date: '2024-01-25',
      time: '2:00 PM IST',
      duration: '5 hours',
      status: 'Past',
      attendees: 950,
      image: '🏗️',
      description: 'Learn to design scalable systems for large-scale applications',
      speaker: 'Sneha Reddy',
      tags: ['System Design', 'Architecture', 'Scalability'],
    },
    {
      id: 6,
      title: 'Career Guidance Session',
      type: 'Webinar',
      date: '2024-03-05',
      time: '5:00 PM IST',
      duration: '1.5 hours',
      status: 'Upcoming',
      attendees: 1800,
      image: '💼',
      description: 'Get expert advice on building your tech career',
      speaker: 'Industry Panel',
      tags: ['Career', 'Guidance', 'Placements'],
    },
  ]

  const filteredEvents = selectedFilter === 'All'
    ? events
    : events.filter(event => 
        selectedFilter === 'Upcoming' ? event.status === 'Upcoming' :
        selectedFilter === 'Past' ? event.status === 'Past' :
        event.type === selectedFilter
      )

  const getStatusColor = (status) => {
    return status === 'Upcoming' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800'
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-ninja-blue to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Events & Workshops</h1>
          <p className="text-xl text-gray-200">Join our live sessions, workshops, and competitions</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  selectedFilter === filter
                    ? 'bg-ninja-orange text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="bg-gradient-to-br from-ninja-blue to-blue-600 p-8 text-center">
                <div className="text-6xl mb-4">{event.image}</div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${getStatusColor(event.status)}`}>
                  {event.status}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                <p className="text-sm text-blue-100">{event.type}</p>
              </div>
              
              <div className="p-6">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">📅</span>
                    <span>{formatDate(event.date)}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">⏰</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">⏱️</span>
                    <span>{event.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">👤</span>
                    <span>{event.speaker}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">👥</span>
                    <span>{event.attendees.toLocaleString()} registered</span>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{event.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {event.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {event.status === 'Upcoming' ? (
                  <button className="w-full bg-ninja-orange text-white py-2 rounded-lg hover:bg-orange-600 transition font-semibold">
                    Register Now
                  </button>
                ) : (
                  <button className="w-full bg-gray-200 text-gray-600 py-2 rounded-lg font-semibold cursor-not-allowed">
                    Event Ended
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No events found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Events

