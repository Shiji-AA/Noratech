import { useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Services from './Components/Services'
import AboutUs from './Components/AboutUs'
import ContactUs from './Components/ContactUs'
import Footer from './Components/Footer'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':     return <Home setCurrentPage={setCurrentPage} />
      case 'services': return <Services setCurrentPage={setCurrentPage} />
      case 'about':    return <AboutUs setCurrentPage={setCurrentPage} />
      case 'contact':  return <ContactUs />
      default:         return <Home setCurrentPage={setCurrentPage} />
    }
  }

  // Scroll to top on page change
  const navigate = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={navigate} />
      <main style={{ minHeight: '80vh' }}>{renderPage()}</main>
      <Footer setCurrentPage={navigate} />
    </div>
  )
}

export default App
