import Nav from './components/Nav'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Location from './components/Location'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Menu />
      <About />
      <Location />
      <Footer />
    </div>
  )
}

export default App