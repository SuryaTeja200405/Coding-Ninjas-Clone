import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Courses from './pages/Courses'
import About from './pages/About'
import Practice from './pages/Practice'
import Events from './pages/Events'
import Blog from './pages/Blog'
import FreeTrial from './pages/FreeTrial'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/about" element={<About />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/events" element={<Events />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/free-trial" element={<FreeTrial />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

