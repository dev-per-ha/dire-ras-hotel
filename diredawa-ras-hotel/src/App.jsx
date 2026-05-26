import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import BookingBar from './components/BookingBar'
import Features   from './components/Features'
import Rooms      from './components/Rooms'
import Footer     from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <Hero />
      <BookingBar />
      <Features />
      <Rooms />
      <Footer />
    </div>
  )
}