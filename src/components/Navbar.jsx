import { useState } from 'react'
import { Link } from 'react-router-dom'
import LoginModal from './LoginModal'
import SignUpModal from './SignUpModal'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)

  const openLogin = () => {
    setIsSignUpOpen(false)
    setIsLoginOpen(true)
    setIsMenuOpen(false)
  }

  const openSignUp = () => {
    setIsLoginOpen(false)
    setIsSignUpOpen(true)
    setIsMenuOpen(false)
  }

  const closeModals = () => {
    setIsLoginOpen(false)
    setIsSignUpOpen(false)
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-ninja-orange">CN</div>
            <span className="text-xl font-bold text-gray-800">Coding Ninjas</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-ninja-orange transition">Home</Link>
            <Link to="/courses" className="text-gray-700 hover:text-ninja-orange transition">Courses</Link>
            <Link to="/about" className="text-gray-700 hover:text-ninja-orange transition">About</Link>
            <Link to="/practice" className="text-gray-700 hover:text-ninja-orange transition">Practice</Link>
            <Link to="/events" className="text-gray-700 hover:text-ninja-orange transition">Events</Link>
            <Link to="/blog" className="text-gray-700 hover:text-ninja-orange transition">Blog</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button onClick={openLogin} className="text-gray-700 hover:text-ninja-orange transition">
              Login
            </button>
            <button onClick={openSignUp} className="bg-ninja-orange text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
              Sign Up
            </button>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link to="/" className="block text-gray-700 hover:text-ninja-orange">Home</Link>
            <Link to="/courses" className="block text-gray-700 hover:text-ninja-orange">Courses</Link>
            <Link to="/about" className="block text-gray-700 hover:text-ninja-orange">About</Link>
            <Link to="/practice" className="block text-gray-700 hover:text-ninja-orange">Practice</Link>
            <Link to="/events" className="block text-gray-700 hover:text-ninja-orange">Events</Link>
            <Link to="/blog" className="block text-gray-700 hover:text-ninja-orange">Blog</Link>
            <div className="pt-4 border-t space-y-2">
              <button onClick={openLogin} className="block w-full text-left text-gray-700 hover:text-ninja-orange">
                Login
              </button>
              <button onClick={openSignUp} className="block w-full bg-ninja-orange text-white px-6 py-2 rounded-lg text-center">
                Sign Up
              </button>
            </div>
          </div>
        )}

        <LoginModal isOpen={isLoginOpen} onClose={closeModals} onSwitchToSignUp={openSignUp} />
        <SignUpModal isOpen={isSignUpOpen} onClose={closeModals} onSwitchToLogin={openLogin} />
      </div>
    </nav>
  )
}

export default Navbar

