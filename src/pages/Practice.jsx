import { useState } from 'react'

const Practice = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting']

  const problems = [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      category: 'Arrays',
      solved: 12500,
      acceptance: '45.2%',
      description: 'Find two numbers that add up to a target value',
    },
    {
      id: 2,
      title: 'Reverse Linked List',
      difficulty: 'Easy',
      category: 'Linked Lists',
      solved: 9800,
      acceptance: '62.5%',
      description: 'Reverse a singly linked list',
    },
    {
      id: 3,
      title: 'Binary Tree Inorder Traversal',
      difficulty: 'Medium',
      category: 'Trees',
      solved: 15200,
      acceptance: '58.3%',
      description: 'Traverse a binary tree in inorder fashion',
    },
    {
      id: 4,
      title: 'Longest Substring Without Repeating Characters',
      difficulty: 'Medium',
      category: 'Strings',
      solved: 11200,
      acceptance: '31.4%',
      description: 'Find the length of the longest substring without repeating characters',
    },
    {
      id: 5,
      title: 'Merge Intervals',
      difficulty: 'Medium',
      category: 'Arrays',
      solved: 8900,
      acceptance: '42.1%',
      description: 'Merge all overlapping intervals',
    },
    {
      id: 6,
      title: 'Course Schedule',
      difficulty: 'Hard',
      category: 'Graphs',
      solved: 5600,
      acceptance: '38.7%',
      description: 'Determine if you can finish all courses',
    },
    {
      id: 7,
      title: 'Coin Change',
      difficulty: 'Medium',
      category: 'Dynamic Programming',
      solved: 10200,
      acceptance: '35.9%',
      description: 'Find the minimum number of coins needed',
    },
    {
      id: 8,
      title: 'Merge Sort',
      difficulty: 'Medium',
      category: 'Sorting',
      solved: 13400,
      acceptance: '52.8%',
      description: 'Implement merge sort algorithm',
    },
    {
      id: 9,
      title: 'Valid Parentheses',
      difficulty: 'Easy',
      category: 'Strings',
      solved: 18700,
      acceptance: '40.2%',
      description: 'Check if parentheses are valid',
    },
    {
      id: 10,
      title: 'Maximum Depth of Binary Tree',
      difficulty: 'Easy',
      category: 'Trees',
      solved: 16500,
      acceptance: '68.9%',
      description: 'Find the maximum depth of a binary tree',
    },
  ]

  const filteredProblems = selectedCategory === 'All'
    ? problems
    : problems.filter(problem => problem.category === selectedCategory)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800'
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'Hard':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-ninja-blue to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Practice Problems</h1>
          <p className="text-xl text-gray-200">Sharpen your coding skills with our curated problem sets</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-ninja-orange mb-2">500+</div>
            <div className="text-gray-600">Problems</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-ninja-blue mb-2">50K+</div>
            <div className="text-gray-600">Submissions</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
            <div className="text-gray-600">Available</div>
          </div>
        </div>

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

        <div className="space-y-4">
          {filteredProblems.map((problem) => (
            <div
              key={problem.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{problem.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                      {problem.category}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{problem.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span>✅ {problem.solved.toLocaleString()} solved</span>
                    <span>📊 {problem.acceptance} acceptance</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-ninja-orange text-white rounded-lg hover:bg-orange-600 transition font-semibold">
                    Solve
                  </button>
                  <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-semibold">
                    View Solution
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">Previous</button>
          <button className="px-4 py-2 bg-ninja-orange text-white rounded-lg">1</button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">2</button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">3</button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">Next</button>
        </div>
      </div>
    </div>
  )
}

export default Practice

