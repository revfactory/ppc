import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import ChatDemo from './components/ChatDemo'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <ChatDemo />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}

export default App
