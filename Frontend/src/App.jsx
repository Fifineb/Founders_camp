
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programme from './components/Programme'
import Sponsors from './components/Sponsors'
import FAQ from './components/FAQ'
import Registration from './components/Registration'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <Hero />
        <About />
        <Programme />
        <Sponsors />
        <FAQ />
        <Registration />
      </main>

      <Footer />
    </div>
  )
}

export default App
