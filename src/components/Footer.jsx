import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-2xl font-bold text-ninja-orange">CN</div>
              <span className="text-xl font-bold text-white">Coding Ninjas</span>
            </div>
            <p className="text-sm">
              Learn coding from the best mentors and build your dream career.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-ninja-orange transition">Facebook</a>
              <a href="#" className="hover:text-ninja-orange transition">Twitter</a>
              <a href="#" className="hover:text-ninja-orange transition">LinkedIn</a>
              <a href="#" className="hover:text-ninja-orange transition">Instagram</a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Courses</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="hover:text-ninja-orange transition">Data Structures</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Web Development</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Machine Learning</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Android Development</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Competitive Programming</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-ninja-orange transition">About Us</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Careers</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Terms & Conditions</Link></li>
              <li><Link to="#" className="hover:text-ninja-orange transition">Refund Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: support@codingninjas.com</li>
              <li>Phone: +91 1234567890</li>
              <li>Address: New Delhi, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 Coding Ninjas. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

