import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Programmes from './components/Programmes'
import Memberships from './components/Memberships'
import Trainers from './components/Trainers'
import ClassSchedule from './components/ClassSchedule'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

/**
 * Northline Fitness — premium strength & conditioning studio concept site.
 * Single-page application with anchor-based sections and smooth scrolling.
 */
export default function App() {
  return (
    <div className="bg-ink text-white min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Programmes />
        <Memberships />
        <Trainers />
        <ClassSchedule />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
