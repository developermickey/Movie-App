/* eslint-disable no-unused-vars */
import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import { Contact, Home } from 'lucide-react'
import About from './pages/About'
import Movies from './pages/Movies'
import WatchList from './pages/WatchList'
import ContactUs from './pages/ContactUs'
import HomePage from './pages/Home'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
     <Navbar />
     <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/watchlist" element={<WatchList />} />
     </Routes>
     <Footer/>
    
    </>
  )
}

export default App