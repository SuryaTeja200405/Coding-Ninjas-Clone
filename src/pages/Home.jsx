import Hero from '../components/sections/Hero'
import Features from '../components/sections/Features'
import CoursesSection from '../components/sections/CoursesSection'
import Testimonials from '../components/sections/Testimonials'
import Stats from '../components/sections/Stats'

const Home = () => {
  return (
    <div>
      <Hero />
      <Stats />
      <Features />
      <CoursesSection />
      <Testimonials />
    </div>
  )
}

export default Home

